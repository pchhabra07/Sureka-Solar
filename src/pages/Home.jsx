import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Plus } from 'lucide-react'
import SolarTour from '../components/SolarTour'

const services = [
  ['Residential solar', 'Roof space, shade and your electricity bill help determine how many panels your home can use. A site survey brings those details together.'],
  ['Commercial solar', 'Shops, offices and other commercial buildings often use power while the sun is up. Comparing daytime demand with usable roof space is the starting point.'],
  ['Industrial solar', 'For factories and warehouses, roof structure, operating shifts and electrical demand shape the layout and capacity of a rooftop system.'],
]

export default function Home() {
  const [active, setActive] = useState(0)
  return <>
    <SolarTour />
    <section className="service-band" id="installations" tabIndex={-1}>
      <div className="shell service-grid">
        <div>
          <span className="kicker"><Sun size={16} /> Solar installations</span>
          <h2>A system for<br /> <em>your space.</em></h2>
        </div>
        <div className="service-list">
          {services.map(([label, body], index) => {
            const expanded = active === index
            const id = 'service-' + index
            return <div key={label} className="service-row">
              <button onClick={() => setActive(expanded ? -1 : index)} aria-expanded={expanded} aria-controls={id}>
                {label}<Plus aria-hidden="true" />
              </button>
              <div className="service-panel" id={id} inert={!expanded} aria-hidden={!expanded}>
                <div>
                  <p>{body}</p>
                  <Link className="text-link" to={'/contact?type=' + label.toLowerCase().replaceAll(' ', '-')}>Discuss this system</Link>
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
    </section>
  </>
}
