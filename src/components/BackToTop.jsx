import { useState, useEffect } from 'react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{
      position: 'fixed', bottom: 30, right: 30, zIndex: 999, width: 48, height: 48,
      borderRadius: '50%', background: 'var(--gradient-1)', color: 'white', border: 'none',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: '1.2rem', boxShadow: '0 4px 20px rgba(108,92,231,0.4)',
      opacity: visible ? 1 : 0, visibility: visible ? 'visible' : 'hidden',
      transform: visible ? 'translateY(0)' : 'translateY(20px)', transition: 'all 0.3s',
    }}>
      <i className="fas fa-arrow-up" />
    </button>
  )
}
