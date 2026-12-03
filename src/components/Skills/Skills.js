import { skillGroups } from '../../portfolio'

const Skills = () => (
  <section className='section shell' id='skills' aria-labelledby='skills-title'>
    <p className='section-kicker'>Technical expertise</p>
    <h2 className='section-heading' id='skills-title'>Tools and practices for dependable mobile delivery.</h2>
    <div className='skills-layout'>
      {skillGroups.map((group) => (
        <article className='skill-group' key={group.title}>
          <h3 className='skill-title'>{group.title}</h3>
          <ul className='skill-list'>{group.skills.map((skill) => <li className='tag' key={skill}>{skill}</li>)}</ul>
        </article>
      ))}
    </div>
  </section>
)

export default Skills
