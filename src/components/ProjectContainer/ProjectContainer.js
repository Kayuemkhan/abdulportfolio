import PropTypes from 'prop-types'
import Icon from '../Icons'

const ProjectLink = ({ href, label }) => (
  <a className='project-link' href={href} target='_blank' rel='noopener noreferrer'>
    {label} <Icon name='external' />
  </a>
)

ProjectLink.propTypes = {
  href: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
}

const ProjectContainer = ({ project }) => {
  const { links } = project
  return (
    <article className='project-card'>
      <p className='project-category'>{project.category}</p>
      <h3>{project.name}</h3>
      <p className='project-problem'>{project.problem}</p>
      <span className='project-detail-label'>Role</span>
      <p className='project-challenge'>{project.role}</p>
      <span className='project-detail-label'>Implemented</span>
      <ul className='project-implementation'>{project.implementation.map((item) => <li key={item}>{item}</li>)}</ul>
      <span className='project-detail-label'>Technical challenge</span>
      <p className='project-challenge'>{project.challenge}</p>
      {project.impact && <p className='project-impact'>{project.impact}</p>}
      <ul className='tag-list'>{project.stack.map((item) => <li className='tag' key={item}>{item}</li>)}</ul>
      <div className='project-links'>
        {links.googlePlay && <ProjectLink href={links.googlePlay} label='Google Play' />}
        {links.appStore && <ProjectLink href={links.appStore} label='App Store' />}
        {links.caseStudy && <ProjectLink href={links.caseStudy} label='Case Study' />}
        {links.source && <ProjectLink href={links.source} label='Source Code' />}
      </div>
    </article>
  )
}

ProjectContainer.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    problem: PropTypes.string.isRequired,
    role: PropTypes.string.isRequired,
    implementation: PropTypes.arrayOf(PropTypes.string).isRequired,
    challenge: PropTypes.string.isRequired,
    impact: PropTypes.string,
    stack: PropTypes.arrayOf(PropTypes.string).isRequired,
    links: PropTypes.shape({
      googlePlay: PropTypes.string,
      appStore: PropTypes.string,
      caseStudy: PropTypes.string,
      source: PropTypes.string,
    }).isRequired,
  }).isRequired,
}

export default ProjectContainer
