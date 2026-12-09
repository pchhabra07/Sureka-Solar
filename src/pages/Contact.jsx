import { useEffect, useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import InterestSelect from '../components/InterestSelect'
import { company } from '../company'

const detailLimit = 500
const handlerLimit = 2000
const requiredFields = [
  { name: 'name', label: 'Your name', autocomplete: 'name', error: 'Enter your name.' },
  { name: 'city', label: 'City', autocomplete: 'address-level2', error: 'Enter your city.' },
]

export default function Contact() {
  const [params] = useSearchParams()
  const { key: visit } = useLocation()
  const [ready, setReady] = useState(false)
  const [draft, setDraft] = useState('')
  const [errors, setErrors] = useState({})
  const [details, setDetails] = useState('')
  const [feedback, setFeedback] = useState('')
  const [manualCopy, setManualCopy] = useState(false)
  const manualText = useRef(null)
  const result = useRef(null)
  const initialType = ready ? params.get('type') : null
  useEffect(() => setReady(true), [])
  useEffect(() => { setDraft(''); setFeedback(''); setManualCopy(false) }, [visit])
  useEffect(() => { if (draft) result.current?.focus() }, [draft])
  useEffect(() => {
    if (manualCopy) { manualText.current.focus(); manualText.current.select() }
  }, [manualCopy])

  function edit(event) {
    setDraft('')
    setFeedback('')
    setManualCopy(false)
    const field = event?.target
    if (field && errors[field.name] && field.value.trim()) {
      setErrors(previous => ({ ...previous, [field.name]: undefined }))
    }
  }

  function prepare(event) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const invalid = requiredFields.filter(field => !data.get(field.name).trim())
    setErrors(Object.fromEntries(invalid.map(field => [field.name, field.error])))
    if (invalid.length) {
      form.elements.namedItem(invalid[0].name).focus()
      return
    }
    const name = data.get('name').trim()
    const city = data.get('city').trim()
    setDraft(('Hello ' + company.name + ', I am ' + name + ' from ' + city +
      '. I would like to discuss ' + data.get('type').toLowerCase() + '.\n\n' + details.trim()).trimEnd())
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft)
      setFeedback('Enquiry copied.')
    } catch {
      setManualCopy(true)
      setFeedback('Select and copy the enquiry below.')
    }
  }

  // URLSearchParams handles Unicode, including a partial surrogate at the input limit.
  const encoded = new URLSearchParams([['text', draft]]).toString().slice('text='.length).replaceAll('+', '%20')
  const whatsapp = 'https://wa.me/' + company.tel.slice(1) + '?text=' + encoded
  const email = 'mailto:' + company.email + '?subject=Solar%20project%20enquiry&body=' + encoded
  return <section className="shell page"><span className="kicker"><i/> Contact</span><h1>Tell us about <em>your roof.</em></h1><div className="contact-grid">
    <div><h2>Project enquiry</h2><p>Prepare a short brief, then send it directly to our team.</p>
      <noscript><p>Call or email our Delhi office using the details below.</p></noscript>
      <form noValidate onSubmit={prepare} onChange={edit}>
        {requiredFields.map(field => <div className="identity-field" key={field.name}>
          <label htmlFor={'enquiry-' + field.name}>{field.label}</label>
          <input id={'enquiry-' + field.name} required name={field.name} autoComplete={field.autocomplete}
            maxLength={80} aria-invalid={errors[field.name] ? true : undefined}
            aria-describedby={errors[field.name] ? field.name + '-error' : undefined} />
          {errors[field.name] && <p className="field-error" id={field.name + '-error'}>{errors[field.name]}</p>}
        </div>)}
        <InterestSelect key={visit + ':' + initialType} initialValue={initialType} onChange={edit} />
        <div className="wide"><label htmlFor="details">Project details (optional)</label>
          <p className="field-hint" id="details-hint">Include your approximate monthly bill or area PIN code. Leave out account numbers and unrelated personal details.</p>
          <textarea id="details" name="details" rows="3" maxLength={detailLimit} value={details}
            aria-describedby="details-hint details-count" onChange={event => setDetails(event.target.value)} />
          <p className="field-hint character-count" id="details-count">{details.length} / {detailLimit}</p>
        </div>
        <div className="wide">
          {!draft && <button className="btn" disabled={!ready}>Prepare enquiry</button>}
          <p role="status" className="draft-status">{draft && (feedback || 'Your enquiry is ready to send.')}</p>
          {draft && <div className="send-options">
            <h3 ref={result} tabIndex={-1}>Send your enquiry</h3>
            {whatsapp.length <= handlerLimit && <a className="btn" href={whatsapp} target="_blank" rel="noreferrer">Open WhatsApp</a>}
            {email.length <= handlerLimit && <a className="text-link" href={email}>Open email draft</a>}
            <button type="button" className="text-link copy-action" onClick={copy}>Copy enquiry</button>
            {(whatsapp.length > handlerLimit || email.length > handlerLimit) && <p className="field-hint">This draft is long for a message link. Copy it and paste it into your preferred app.</p>}
            {manualCopy && <label className="manual-copy">Enquiry text<textarea ref={manualText} readOnly value={draft} rows="5" /></label>}
          </div>}
        </div>
      </form></div>
    <aside><h3>{company.name}</h3><a href={'tel:'+company.tel}><Phone/>{company.phone}</a><a href={'mailto:'+company.email}><Mail/>{company.email}</a><p><MapPin/>{[company.street, company.area, company.city].join(', ')}</p><SocialLinks /></aside>
  </div></section>
}
