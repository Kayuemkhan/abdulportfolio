import Icon from '../Icons'
import { hero, site } from '../../portfolio'

const About = () => (
  <section className='shell hero' aria-labelledby='hero-title'>
    <div>
      <p className='eyebrow'>{site.specialty}</p>
      <h1 id='hero-title'>
        {site.name} is a <span>{site.title}</span>.
      </h1>
      <p className='hero-intro'>{hero.description}</p>
      <div className='hero-actions'>
        <a className='button button-primary' href='#projects'>View My Work</a>
        <a className='button' href={site.resumeUrl} target='_blank' rel='noopener noreferrer'>Download Resume</a>
        <a className='button button-quiet' href={`mailto:${site.email}`}>Let&apos;s Talk</a>
      </div>
      <div className='social-row hero-socials' aria-label='Professional profiles'>
        <a className='social-link' href={site.social.github} target='_blank' rel='noopener noreferrer' aria-label='Visit Abdul Kayuem on GitHub'>
          <Icon name='github' />
        </a>
        <a className='social-link' href={site.social.linkedin} target='_blank' rel='noopener noreferrer' aria-label='Visit Abdul Kayuem on LinkedIn'>
          <Icon name='linkedin' />
        </a>
      </div>
    </div>
    <aside className='hero-panel' aria-label='Professional highlights'>
      <p className='eyebrow'>Product engineering</p>
      <p className='hero-panel-label'>{hero.headline}</p>
      <ul className='proof-list'>
        {hero.proof.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </aside>
  </section>
)

export default About
