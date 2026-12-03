import { createContext, useEffect, useState } from 'react'
import PropTypes from 'prop-types'

const ThemeContext = createContext()

const getPreferredTheme = () => {
  const savedTheme = localStorage.getItem('themeName')
  if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState(getPreferredTheme)

  useEffect(() => {
    document.documentElement.style.colorScheme = themeName
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeName === 'dark' ? '#101827' : '#f7f9fc')
  }, [themeName])

  const toggleTheme = () => {
    const nextTheme = themeName === 'dark' ? 'light' : 'dark'
    localStorage.setItem('themeName', nextTheme)
    setThemeName(nextTheme)
  }

  return <ThemeContext.Provider value={[{ themeName, toggleTheme }]}>{children}</ThemeContext.Provider>
}

ThemeProvider.propTypes = { children: PropTypes.node.isRequired }

export { ThemeProvider, ThemeContext }
