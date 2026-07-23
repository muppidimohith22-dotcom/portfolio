import { useEffect, useRef } from 'react'

const roles = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver', 'Open Source Contributor']

export default function Hero() {
  const canvasRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    let roleIndex = 0, charIndex = 0, isDeleting = false
    let timer

    function type() {
      const current = roles[roleIndex]
      if (isDeleting) { charIndex--; textRef.current.textContent = current.substring(0, charIndex) }
      else { charIndex++; textRef.current.textContent = current.substring(0, charIndex) }

      if (!isDeleting && charIndex === current.length) { isDeleting = true; timer = setTimeout(type, 2000) }
      else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; timer = setTimeout(type, 500) }
      else { timer = setTimeout(type, isDeleting ? 50 : 100) }
    }
    type()
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let particles = [], mouseX = null, mouseY = null, animId

    function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height
        this.size = Math.random() * 3 + 1; this.opacity = Math.random() * 0.5 + 0.1
        this.speedX = (Math.random() - 0.5) * 0.5; this.speedY = (Math.random() - 0.5) * 0.5
      }
      update() {
        this.x += this.speedX; this.y += this.speedY
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height
        }
      }
      draw() {
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(108, 92, 231, ${this.opacity})`; ctx.fill()
      }
    }

    const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 80)
    for (let i = 0; i < count; i++) particles.push(new Particle())

    const onMove = (e) => { mouseX = e.clientX; mouseY = e.clientY }
    document.addEventListener('mousemove', onMove)

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x, dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(108, 92, 231, ${0.08 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      }
      if (mouseX !== null) {
        particles.forEach(p => {
          const dx = mouseX - p.x, dy = mouseY - p.y, dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouseX, mouseY)
            ctx.strokeStyle = `rgba(108, 92, 231, ${0.12 * (1 - dist / 150)})`
            ctx.lineWidth = 0.5; ctx.stroke()
          }
        })
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <section id="home" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', position: 'relative', overflow: 'hidden',
      background: 'var(--bg)',
    }}>
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />

      <div style={{ textAlign: 'center', zIndex: 1, padding: '0 24px' }}>
        <p style={{ fontSize: '1.1rem', color: 'var(--primary-light)', fontWeight: 500, marginBottom: 8, animation: 'fadeUp 0.6s 0.3s forwards', opacity: 0 }}>Hello, I'm</p>
        <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800, background: 'var(--gradient-1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 12, animation: 'fadeUp 0.6s 0.5s forwards', opacity: 0 }}>Mohith</h1>
        <div style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', fontWeight: 500, color: 'var(--text-muted)', marginBottom: 16, minHeight: '2.2rem', animation: 'fadeUp 0.6s 0.7s forwards', opacity: 0 }}>
          <span ref={textRef} style={{ color: 'var(--secondary)' }} />
          <span style={{ color: 'var(--primary)', animation: 'blink 0.7s infinite', marginLeft: 2 }}>|</span>
        </div>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 32px', animation: 'fadeUp 0.6s 0.9s forwards', opacity: 0 }}>I craft exceptional digital experiences with clean code and creative design.</p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeUp 0.6s 1.1s forwards', opacity: 0 }}>
          <a href="#projects" className="btn primary"><span>View My Work</span><i className="fas fa-arrow-right" /></a>
          <a href="#contact" className="btn secondary">Let's Talk</a>
        </div>
        <div style={{ display: 'flex', gap: 20, justifyContent: 'center', marginTop: 40, animation: 'fadeUp 0.6s 1.3s forwards', opacity: 0 }}>
          {['github', 'linkedin-in', 'twitter', 'instagram'].map(s => (
            <a key={s} href="#" style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '1.1rem', transition: 'all 0.3s' }}>
              <i className={`fab fa-${s}`} />
            </a>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, animation: 'fadeUp 0.6s 1.5s forwards', opacity: 0 }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 2 }}>Scroll Down</span>
        <div style={{ width: 26, height: 40, border: '2px solid var(--text-muted)', borderRadius: 13, display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
          <div style={{ width: 4, height: 8, background: 'var(--primary)', borderRadius: 4, animation: 'scrollAnim 1.5s infinite' }} />
        </div>
      </div>

      <style>{`
        @keyframes scrollAnim { 0% { transform: translateY(0); opacity: 1; } 100% { transform: translateY(12px); opacity: 0; } }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </section>
  )
}
