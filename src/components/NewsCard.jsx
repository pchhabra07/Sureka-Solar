import { motion } from 'framer-motion'
import { ArrowRight, Sun } from 'lucide-react'

export default function NewsCard({ article, delay = 0 }) {
  const { title, description, url, urlToImage, source, publishedAt } = article
  const formattedDate = publishedAt ? new Date(publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }} whileHover={{ y: -6 }}
      style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden', transition: 'box-shadow 0.3s ease, border-color 0.3s ease' }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 30px rgba(21,101,192,0.08)'; e.currentTarget.style.borderColor = 'rgba(21,101,192,0.2)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--color-border)' }}
    >
      <div style={{ width: '100%', height: '200px', position: 'relative', overflow: 'hidden' }}>
        {urlToImage ? (
          <img src={urlToImage} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }} />
        ) : null}
        <div style={{ display: urlToImage ? 'none' : 'flex', width: '100%', height: '100%', background: 'linear-gradient(135deg, #E3F2FD 0%, #E8F5E9 100%)', alignItems: 'center', justifyContent: 'center', position: urlToImage ? 'absolute' : 'relative', inset: 0 }}>
          <Sun size={40} style={{ color: 'rgba(21,101,192,0.2)' }} />
        </div>
      </div>
      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0D9668', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{source?.name || 'Solar News'}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{formattedDate}</span>
        </div>
        <h3 style={{ fontFamily: "'Clash Display', sans-serif", fontSize: '1.05rem', fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.4, marginBottom: '0.65rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{title}</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '1.25rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: '#1565C0', transition: 'gap 0.2s ease' }}
          onMouseEnter={e => e.currentTarget.style.gap = '0.7rem'} onMouseLeave={e => e.currentTarget.style.gap = '0.4rem'}>
          Read Full Article <ArrowRight size={14} />
        </a>
      </div>
    </motion.article>
  )
}
