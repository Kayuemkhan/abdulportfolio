import { impact } from '../../portfolio'

const Impact = () => (
  <section className='impact-section' aria-labelledby='impact-title'>
    <h2 className='sr-only' id='impact-title'>Professional impact</h2>
    <div className='shell impact-grid'>
      {impact.map((item) => (
        <div className='impact-item' key={item.label}>
          <span className='impact-value'>{item.value}</span>
          <span className='impact-label'>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
)

export default Impact
