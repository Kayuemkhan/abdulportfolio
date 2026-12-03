import { projects } from '../../portfolio'
import ProjectContainer from '../ProjectContainer/ProjectContainer'

const Projects = () => (
  <section className='section shell' id='projects' aria-labelledby='projects-title'>
    <p className='section-kicker'>Selected work</p>
    <h2 className='section-heading' id='projects-title'>Mobile products built for real-world complexity.</h2>
    <p className='section-intro'>A selection of verified work across banking, commerce, food delivery, communication, and enterprise systems.</p>
    <div className='projects-grid'>
      {projects.map((project) => <ProjectContainer key={project.name} project={project} />)}
    </div>
  </section>
)

export default Projects
