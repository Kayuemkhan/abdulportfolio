import { useEffect, useState } from 'react'
import Icon from '../Icons'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setIsVisible(window.scrollY > 640)
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  if (!isVisible) return null

  return <a className='back-to-top' href='#top' aria-label='Back to top'><Icon name='arrowUp' /></a>
}

export default ScrollToTop
