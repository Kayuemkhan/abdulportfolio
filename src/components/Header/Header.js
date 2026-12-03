import { site } from '../../portfolio'
import Navbar from '../Navbar/Navbar'

const Header = () => (
  <header className='site-header'>
    <div className='shell header-inner'>
      <a className='brand' href='#top' aria-label={`${site.name}, back to top`}>
        <span className='brand-mark' aria-hidden='true'>AK</span>
        <span>{site.name}</span>
      </a>
      <Navbar />
    </div>
  </header>
)

export default Header
