import { approach } from '../../portfolio'

const Approach = () => (
  <section className='section shell' aria-labelledby='approach-title'>
    <p className='section-kicker'>Engineering approach</p>
    <h2 className='section-heading' id='approach-title'>Practical choices that keep products moving.</h2>
    <div className='approach-grid'>
      {approach.map((item) => (
        <article className='approach-card' key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  </section>
)

export default Approach
