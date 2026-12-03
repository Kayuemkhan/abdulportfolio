import { site } from '../../portfolio'

const Footer = () => (
  <footer className='site-footer'>
    <div className='shell footer-inner'>
      <p>Designed and built by Abdul Kayuem.</p>
      <div className='footer-links'>
        <a href={site.repositoryUrl} target='_blank' rel='noopener noreferrer'>Portfolio repository</a>
        <a href='#top'>Back to top</a>
      </div>
    </div>
  </footer>
)

export default Footer
