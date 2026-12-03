import Icon from '../Icons'
import { site } from '../../portfolio'

const Contact = () => (
  <section className='section shell contact-section' id='contact' aria-labelledby='contact-title'>
    <div className='contact-panel'>
      <div>
        <p className='section-kicker'>Contact</p>
        <h2 className='contact-heading' id='contact-title'>Have a mobile product, engineering challenge, or senior opportunity to discuss? Let&apos;s talk.</h2>
        <p className='contact-copy'>Open to remote and international opportunities where thoughtful mobile engineering can make a measurable difference.</p>
      </div>
      <div className='contact-actions'>
        <a className='button button-primary' href={`mailto:${site.email}`}><Icon name='mail' />&nbsp; Email Me</a>
        <div className='contact-links' aria-label='Contact profiles'>
          <a className='contact-link' href={site.social.linkedin} target='_blank' rel='noopener noreferrer' aria-label='Connect on LinkedIn'><Icon name='linkedin' /></a>
          <a className='contact-link' href={site.social.github} target='_blank' rel='noopener noreferrer' aria-label='View GitHub profile'><Icon name='github' /></a>
        </div>
        <div>
          <p className='contact-details'><span className='contact-detail-label'>Location</span>{site.location}</p>
          {site.remoteAvailable && <p className='contact-details'><span className='contact-detail-label'>Availability</span>Remote and international opportunities</p>}
        </div>
      </div>
    </div>
  </section>
)

export default Contact
