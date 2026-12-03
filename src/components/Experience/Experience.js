import { experience } from '../../portfolio'

const Experience = () => (
  <section className='section shell' id='experience' aria-labelledby='experience-title'>
    <p className='section-kicker'>Experience</p>
    <h2 className='section-heading' id='experience-title'>Implementation ownership across mobile and backend systems.</h2>
    <div className='timeline'>
      {experience.map((item) => (
        <article className='experience-card' key={`${item.company}-${item.dates}`}>
          <div>
            <p className='experience-date'>{item.dates}</p>
            <h3>{item.company}</h3>
            <p className='experience-role'>{item.role}</p>
          </div>
          <div className='experience-details'>
            <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
            <ul className='tag-list'>{item.technologies.map((technology) => <li className='tag' key={technology}>{technology}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  </section>
)

export default Experience
