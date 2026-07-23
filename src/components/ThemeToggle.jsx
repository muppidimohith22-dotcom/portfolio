export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      style={{
        position: 'fixed', top: 20, right: 20, zIndex: 1001,
        width: 44, height: 44, borderRadius: '50%',
        background: 'var(--glass-bg)', backdropFilter: 'blur(12px)',
        border: '1px solid var(--glass-border)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text)', cursor: 'pointer', fontSize: '1.2rem',
        boxShadow: 'var(--shadow)', transition: 'all 0.3s',
      }}
    >
      <i className={theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun'} />
    </button>
  )
}
