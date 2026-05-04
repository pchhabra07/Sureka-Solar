import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { ChevronRight, Send, CheckCircle, MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'

const pageTransition = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.4 } }
const inquiryTypes = ['Residential Installation', 'Commercial Installation', 'AMC', 'Solar Financing', 'General Inquiry']
const inputStyle = {
  width: '100%', padding: '0.85rem 1rem', background: '#FFFFFF',
  border: '1px solid var(--color-border)', borderRadius: '10px',
  color: 'var(--color-text-primary)', fontFamily: "'DM Sans', sans-serif",
  fontSize: '0.9rem', outline: 'none', transition: 'border-color 0.2s ease',
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = async () => { setSubmitting(true); await new Promise(r => setTimeout(r, 1500)); setSubmitting(false); setSubmitted(true); reset() }

  return (
    <motion.div {...pageTransition}>
      <section style={{ background: 'linear-gradient(180deg, var(--color-surface) 0%, #FFFFFF 100%)', paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <Link to="/" style={{ color: '#1565C0' }}>Home</Link><ChevronRight size={14} /><span>Contact</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, color: 'var(--color-text-primary)' }}>Get in Touch</motion.h1>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '3rem' }} className="contact-grid">
            <div>
              {/* WhatsApp */}
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                style={{ background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.2)', borderRadius: '14px', padding: '1.25rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>Prefer to chat?</p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Reach us instantly on WhatsApp</p>
                  </div>
                </div>
                <a href="https://wa.me/919810000000?text=Hi%2C%20I%27m%20interested%20in%20Sureka%20Solar%27s%20services." target="_blank" rel="noopener noreferrer"
                  style={{ padding: '0.6rem 1.25rem', background: '#25D366', color: '#fff', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>Start WhatsApp Chat</a>
              </motion.div>

              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '3rem', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px' }}>
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 10, delay: 0.2 }}>
                    <CheckCircle size={56} style={{ color: '#0D9668', marginBottom: '1rem' }} />
                  </motion.div>
                  <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.5rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>Thank you!</h3>
                  <p style={{ color: 'var(--color-text-secondary)' }}>We'll get back to you within 24 hours.</p>
                  <button onClick={() => setSubmitted(false)} style={{ marginTop: '1.5rem', padding: '0.6rem 1.5rem', background: 'rgba(21,101,192,0.06)', border: '1px solid rgba(21,101,192,0.15)', borderRadius: '999px', color: '#1565C0', fontSize: '0.85rem', fontWeight: 600 }}>Send Another Message</button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <input {...register('fullName', { required: 'Full name is required' })} placeholder="Full Name *" style={{ ...inputStyle, borderColor: errors.fullName ? '#e74c3c' : 'var(--color-border)' }} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = errors.fullName ? '#e74c3c' : 'var(--color-border)'} />
                    {errors.fullName && <p style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '0.3rem' }}>{errors.fullName.message}</p>}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-row">
                    <div>
                      <input {...register('phone', { required: 'Phone is required', pattern: { value: /^[6-9]\d{9}$/, message: 'Enter valid 10-digit Indian number' } })} placeholder="Phone Number *" style={{ ...inputStyle, borderColor: errors.phone ? '#e74c3c' : 'var(--color-border)' }} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = errors.phone ? '#e74c3c' : 'var(--color-border)'} />
                      {errors.phone && <p style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '0.3rem' }}>{errors.phone.message}</p>}
                    </div>
                    <div>
                      <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} placeholder="Email Address *" style={{ ...inputStyle, borderColor: errors.email ? '#e74c3c' : 'var(--color-border)' }} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = errors.email ? '#e74c3c' : 'var(--color-border)'} />
                      {errors.email && <p style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '0.3rem' }}>{errors.email.message}</p>}
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-row">
                    <input {...register('city')} placeholder="City" style={inputStyle} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'} />
                    <select {...register('inquiryType')} style={{ ...inputStyle, appearance: 'none' }} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = 'var(--color-border)'}>
                      <option value="">Type of Inquiry</option>
                      {inquiryTypes.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div>
                    <textarea {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Minimum 20 characters' } })} placeholder="Your Message * (min. 20 characters)" rows={4} style={{ ...inputStyle, resize: 'vertical', borderColor: errors.message ? '#e74c3c' : 'var(--color-border)' }} onFocus={e => e.target.style.borderColor = '#1565C0'} onBlur={e => e.target.style.borderColor = errors.message ? '#e74c3c' : 'var(--color-border)'} />
                    {errors.message && <p style={{ fontSize: '0.75rem', color: '#e74c3c', marginTop: '0.3rem' }}>{errors.message.message}</p>}
                  </div>
                  <button type="submit" disabled={submitting} className="btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: submitting ? 0.7 : 1, padding: '1rem', fontSize: '0.95rem' }}>
                    {submitting ? 'Sending...' : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '2rem' }}>
                <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: '1.5rem' }}>Contact Information</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <MapPin size={18} style={{ color: '#1565C0', marginTop: '2px', flexShrink: 0 }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>Plot 14, Okhla Industrial Area, Phase II, New Delhi – 110020</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <Phone size={18} style={{ color: '#1565C0', flexShrink: 0 }} />
                    <a href="tel:+919810000000" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>+91-98100-00000</a>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <Mail size={18} style={{ color: '#1565C0', flexShrink: 0 }} />
                    <a href="mailto:info@surekasolar.in" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>info@surekasolar.in</a>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <Clock size={18} style={{ color: '#1565C0', flexShrink: 0 }} />
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Mon – Sat, 9 AM – 7 PM IST</p>
                  </div>
                </div>
                <div style={{ marginTop: '1.5rem', height: '180px', background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <a href="https://maps.google.com/?q=Okhla+Industrial+Area+Phase+II+New+Delhi" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', color: '#1565C0', fontWeight: 500 }}>View on Google Maps <ExternalLink size={14} /></a>
                </div>
                <div style={{ marginTop: '1.5rem' }}>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '0.75rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Office Locations</p>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['New Delhi (HQ)', 'Mumbai', 'Bengaluru'].map(city => (
                      <span key={city} style={{ padding: '0.4rem 0.85rem', background: 'rgba(21,101,192,0.04)', border: '1px solid rgba(21,101,192,0.12)', borderRadius: '999px', fontSize: '0.8rem', color: '#1565C0', fontWeight: 500 }}>{city}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } .form-row { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>
    </motion.div>
  )
}
