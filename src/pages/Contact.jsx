import { useEffect, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import InterestSelect from '../components/InterestSelect'
import { company } from '../company'

export default function Contact() {
  const [params] = useSearchParams()
  const { key: visit } = useLocation()
  const initialType = params.get('type') || 'Residential solar'
  const [draft,setDraft] = useState(null)
  useEffect(() => setDraft(null), [visit])
  function prepare(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const text = 'Hello ' + company.name + ', I am ' + data.get('name') + ' from ' + data.get('city') + '. I would like to discuss ' + data.get('type').toLowerCase() + '.\n\n' + data.get('details')
    setDraft(encodeURIComponent(text))
  }
  return <section className="shell page"><span className="kicker"><i/> Contact</span><h1>Tell us about <em>your roof.</em></h1><div className="contact-grid">
    <div><h2>Project enquiry</h2><p>Prepare a short brief, then send it directly to our team.</p>
      <form onSubmit={prepare} onChange={()=>setDraft(null)}>
        <label>Your name<input required name="name" autoComplete="name"/></label><label>City<input required name="city" autoComplete="address-level2"/></label>
        <InterestSelect key={visit} initialValue={initialType} onChange={() => setDraft(null)} />
        <label className="wide">Project details<textarea name="details" rows="3" placeholder="Your roof type, monthly usage or questions"/></label>
        <div className="wide">{draft === null ? <button className="btn">Prepare enquiry</button> : <div className="send-options" role="status"><span>Choose where to send your enquiry.</span><a className="btn" href={'https://wa.me/'+company.tel.slice(1)+'?text='+draft} target="_blank" rel="noreferrer">Open WhatsApp</a><a className="text-link" href={'mailto:'+company.email+'?subject=Solar%20project%20enquiry&body='+draft}>Open email draft</a></div>}</div>
      </form></div>
    <aside><h3>{company.name}</h3><a href={'tel:'+company.tel}><Phone/>{company.phone}</a><a href={'mailto:'+company.email}><Mail/>{company.email}</a><p><MapPin/>{[company.street, company.area, company.city].join(', ')}</p><SocialLinks /></aside>
  </div></section>
}
