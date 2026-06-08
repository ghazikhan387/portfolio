import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/contact', label: 'Contact' },
]

export function TopNavBar() {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMenuOpen(false), 0)
    return () => clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    let cancelled = false
    function handleScroll() {
      if (!cancelled) {
        setScrolled(window.scrollY > 10)
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const isActive = (path) => location.pathname === path

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-surface/80 backdrop-blur-md border-b border-outline-variant/50'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-main flex items-center justify-between h-16">
        <Link to="/" className="text-headline-md text-primary font-sans">
          Ghazi
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-2 rounded text-label-mono transition-colors ${
                isActive(link.to)
                  ? 'text-primary bg-primary/5'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-3 py-2 text-label-mono text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded transition-colors"
          >
            Resume
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded hover:bg-surface-container transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="material-symbols-outlined text-on-surface">
            {menuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-surface border-b border-outline-variant/50">
          <div className="container-main py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2.5 rounded text-label-mono transition-colors ${
                  isActive(link.to)
                    ? 'text-primary bg-primary/5'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 text-label-mono text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
