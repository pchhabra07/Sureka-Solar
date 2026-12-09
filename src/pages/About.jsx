import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function About() {
  return <article className="shell page about-page">
    <span className="kicker"><i /> About Sureka Energies</span>
    <h1>Rooftop solar, <em>from Delhi.</em></h1>

    <section className="about-row">
      <h2>Our story</h2>
      <div className="about-copy">
        <p className="founder-intro">Kabir Nagpal founded Sureka Energies in New Delhi to help people put their rooftops to work.</p>
        <p>Based in Mangolpuri Industrial Area, our team works with homeowners, businesses and industrial sites on rooftop solar installations. We also help look after systems already in use, from panel cleaning to maintenance.</p>
        <p>Our first conversation starts with the roof itself. Where does the shade fall? When does the building use the most electricity? Can someone reach the panels to clean them? Those details shape the system we discuss with you.</p>
        <Link className="text-link" to="/contact">Talk to us about your roof</Link>
      </div>
    </section>

    <section className="about-row">
      <h2>From enquiry to quote</h2>
      <div className="about-copy">
        <p><strong>Enquiry.</strong> Tell us where the building is and roughly how much electricity it uses each month.</p>
        <p><strong>Site survey.</strong> A survey checks usable roof space, shade, access and the existing electrical setup.</p>
        <p><strong>Quote.</strong> Review the proposed system size, equipment, installation work and price before deciding whether to go ahead.</p>
      </div>
    </section>

    <section className="about-row scheme-row" id="pm-surya-ghar" tabIndex={-1}>
      <h2>PM Surya Ghar</h2>
      <div className="about-copy">
        <p>PM Surya Ghar: Muft Bijli Yojana offers central financial assistance to eligible households installing grid-connected rooftop solar in India.</p>
        <p>Homeowners can check their eligibility and apply through the national portal. Keep your electricity bill handy when you register so you can identify your distribution company and electricity consumer number.</p>
        <a className="text-link scheme-link" href="https://www.pmsuryaghar.gov.in/">Visit the official PM Surya Ghar portal <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
  </article>
}
