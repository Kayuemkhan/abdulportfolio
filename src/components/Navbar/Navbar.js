import { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../contexts/theme'
import Icon from '../Icons'

const navItems = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
]

const Navbar = () => {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const sections = navItems.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries.find((entry) => entry.isIntersecting)
        if (visibleSection) setActiveSection(visibleSection.target.id)
      },
      { rootMargin: '-20% 0px -65% 0px' }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className='primary-nav' aria-label='Primary navigation'>
      <ul className={`nav-links${isOpen ? ' is-open' : ''}`} id='primary-navigation'>
        {navItems.map(({ label, id }) => (
          <li key={id}>
            <a className='nav-link' href={`#${id}`} aria-current={activeSection === id ? 'page' : undefined} onClick={closeMenu}>
              {label}
            </a>
          </li>
        ))}
      </ul>
      <button
        className='icon-button'
        type='button'
        onClick={toggleTheme}
        aria-label={`Switch to ${themeName === 'dark' ? 'light' : 'dark'} theme`}
      >
        <Icon name={themeName === 'dark' ? 'sun' : 'moon'} />
      </button>
      <button
        className='menu-button'
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`${isOpen ? 'Close' : 'Open'} navigation menu`}
        aria-controls='primary-navigation'
        aria-expanded={isOpen}
      >
        <Icon name={isOpen ? 'close' : 'menu'} />
      </button>
    </nav>
  )
}

export default Navbar
