import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '../data/portfolio'
import CvAction from './CvAction'

export default function Navbar({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Abdul Haseeb, home">
          <span className="brand-mark">AH</span>
          <span className="brand-name">Abdul Haseeb<span className="brand-period">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div id="primary-navigation" className={`nav-content${menuOpen ? ' nav-open' : ''}`}>
          <ul className="nav-links">
            {navigation.map((item) => {
              const section = item.href.slice(1)
              return (
                <li key={item.href}>
                  <a
                    className={activeSection === section ? 'nav-link active' : 'nav-link'}
                    aria-current={activeSection === section ? 'location' : undefined}
                    href={item.href}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
          <div className="cv-action"><CvAction compact /></div>
        </div>
      </nav>
    </header>
  )
}
