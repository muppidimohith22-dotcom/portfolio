import { useState, useEffect } from 'react'

const links = ['home', 'about', 'skills', 'projects', 'experience', 'testimonials', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY + 100
      for (const id of links) {
        const el = document.getElementById(id)
        if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 1000,
      background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--glass-border)',
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px' }}>
        <button onClick={() => scrollTo('home')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          fontSize: '1.6rem', fontWeight: 800, color: 'var(--text)', fontFamily: 'var(--font)',
        }}>
          Mohith<span style={{ color: 'var(--primary)' }}>.</span>
        </button>

        <ul style={{ display: 'flex', gap: 32, listStyle: 'none' }} className="nav-links-desktop">
          {links.map(l => (
            <li key={l}>
              <button onClick={() => scrollTo(l)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: active === l ? 'var(--text)' : 'var(--text-muted)',
                fontWeight: 500, fontSize: '0.9rem', fontFamily: 'var(--font)',
                padding: '4px 0', position: 'relative', transition: 'color 0.3s',
              }}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
                <span style={{
                  position: 'absolute', bottom: -2, left: 0,
                  width: active === l ? '100%' : 0, height: 2,
                  background: 'var(--gradient-1)', transition: 'width 0.3s',
                }} />
              </button>
            </li>
          ))}
        </ul>

        <button onClick={() => setOpen(!open)} className="hamburger" style={{
          display: 'none', flexDirection: 'column', gap: 5,
          background: 'none', border: 'none', cursor: 'pointer', zIndex: 1001,
        }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: 26, height: 3, background: 'var(--text)', borderRadius: 3,
              transition: 'all 0.3s',
              transform: open && i === 0 ? 'rotate(45deg) translate(5px,6px)'
                      : open && i === 2 ? 'rotate(-45deg) translate(5px,-6px)' : 'none',
              opacity: open && i === 1 ? 0 : 1,
            }} />
          ))}
        </button>
      </div>

      {open && (
        <ul style={{
          display: 'flex', flexDirection: 'column', gap: 20, padding: 24,
          background: 'var(--glass-bg)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--glass-border)', listStyle: 'none',
        }}>
          {links.map(l => (
            <li key={l}>
              <button onClick={() => scrollTo(l)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', fontWeight: 500,
                fontSize: '0.95rem', fontFamily: 'var(--font)',
              }}>
                {l.charAt(0).toUpperCase() + l.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}
