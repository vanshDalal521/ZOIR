import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
]

export default function Header() {
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="text-sm font-sans font-semibold tracking-[0.3em] uppercase text-obsidian/80">
            NOIR
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-sans transition-all duration-300 ${
                  location.pathname === link.path
                    ? 'text-obsidian font-medium'
                    : 'text-obsidian/50 hover:text-obsidian/80 font-normal'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <span className="text-xs font-serif text-obsidian/20 select-none">◆</span>
          </div>

          <button
            onClick={() => setNavOpen(!navOpen)}
            className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-[3px]"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-px bg-obsidian/70 transition-all duration-500 ${navOpen ? 'rotate-45 translate-y-[3.5px]' : ''}`} />
            <span className={`block w-5 h-px bg-obsidian/70 transition-all duration-500 ${navOpen ? '-rotate-45 -translate-y-[3.5px]' : ''}`} />
          </button>
        </div>
      </div>

      <div className={`max-w-[1440px] mx-auto px-6 overflow-hidden transition-all duration-500 ${navOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <div className="bg-white/80 backdrop-blur-md rounded-none border border-obsidian/10 px-6 py-5 space-y-0">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setNavOpen(false)}
              className={`block py-3 text-base font-sans transition-colors ${
                location.pathname === link.path ? 'text-obsidian font-medium' : 'text-obsidian/60 hover:text-obsidian/80'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 mt-3 border-t border-obsidian/10 text-center">
            <span className="text-xs font-serif text-obsidian/20 select-none">◆</span>
          </div>
        </div>
      </div>
    </header>
  )
}
