import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight, Loader2 } from 'lucide-react'
import NewsCard from '../components/NewsCard'
import useNewsApi from '../hooks/useNewsApi'

const pageTransition = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.4 } }

const categories = [
  { label: 'All', keywords: [] },
  { label: 'Solar Technology', keywords: ['technology', 'cell', 'panel', 'efficiency', 'perovskite'] },
  { label: 'Policy & Regulation', keywords: ['policy', 'regulation', 'government', 'subsidy', 'tariff', 'duty'] },
  { label: 'Market Trends', keywords: ['market', 'investment', 'growth', 'demand', 'price', 'cost'] },
  { label: 'Installations', keywords: ['install', 'rooftop', 'project', 'capacity', 'plant', 'park'] },
]

function SkeletonCard() {
  return (
    <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: '16px', overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: '200px', borderRadius: 0 }} />
      <div style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <div className="skeleton" style={{ width: '80px', height: '14px' }} />
          <div className="skeleton" style={{ width: '90px', height: '14px' }} />
        </div>
        <div className="skeleton" style={{ height: '20px', marginBottom: '0.5rem' }} />
        <div className="skeleton" style={{ height: '20px', width: '70%', marginBottom: '1rem' }} />
        <div className="skeleton" style={{ height: '14px', marginBottom: '0.35rem' }} />
        <div className="skeleton" style={{ height: '14px', marginBottom: '0.35rem' }} />
        <div className="skeleton" style={{ height: '14px', width: '50%' }} />
      </div>
    </div>
  )
}

export default function News() {
  const { articles, loading, error, hasMore, fetchNews, loadMore } = useNewsApi()
  const [activeCategory, setActiveCategory] = useState('All')
  const [loadingMore, setLoadingMore] = useState(false)

  useEffect(() => { fetchNews(1) }, [fetchNews])

  const filteredArticles = activeCategory === 'All' ? articles : articles.filter(a => {
    const cat = categories.find(c => c.label === activeCategory)
    if (!cat) return true
    const text = `${a.title} ${a.description}`.toLowerCase()
    return cat.keywords.some(kw => text.includes(kw))
  })

  const handleLoadMore = async () => { setLoadingMore(true); await loadMore(); setLoadingMore(false) }

  return (
    <motion.div {...pageTransition}>
      <section style={{ background: 'linear-gradient(180deg, var(--color-surface) 0%, #FFFFFF 100%)', paddingTop: '8rem', paddingBottom: '4rem' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            <Link to="/" style={{ color: '#1565C0' }}>Home</Link><ChevronRight size={14} /><span>News</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ fontFamily: "'Clash Display', sans-serif", fontSize: 'clamp(2rem,5vw,3.5rem)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: '0.75rem' }}>Solar Energy News</motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontSize: '1.05rem', color: 'var(--color-text-secondary)', maxWidth: '600px' }}>Stay updated with the latest developments in solar energy, renewable technology, and clean energy policy.</motion.p>
        </div>
      </section>

      <section className="section-padding" style={{ background: '#FFFFFF' }}>
        <div className="section-container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
            {categories.map(cat => (
              <button key={cat.label} onClick={() => setActiveCategory(cat.label)}
                style={{ padding: '0.5rem 1.25rem', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 500, border: '1px solid', transition: 'all 0.2s ease',
                  background: activeCategory === cat.label ? 'rgba(21,101,192,0.08)' : 'transparent',
                  color: activeCategory === cat.label ? '#1565C0' : 'var(--color-text-secondary)',
                  borderColor: activeCategory === cat.label ? 'rgba(21,101,192,0.25)' : 'var(--color-border)' }}>
                {cat.label}
              </button>
            ))}
          </motion.div>

          {loading && !articles.length ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="news-grid">
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="news-grid">
                {filteredArticles.map((article, i) => <NewsCard key={i} article={article} delay={i * 0.05} />)}
              </div>
              {filteredArticles.length === 0 && <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}><p>No articles found for this category.</p></div>}
              {hasMore && activeCategory === 'All' && (
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                  <button onClick={handleLoadMore} disabled={loadingMore} className="btn-secondary" style={{ opacity: loadingMore ? 0.7 : 1 }}>
                    {loadingMore ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Loading...</> : 'Load More'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @media (max-width: 1024px) { .news-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 640px) { .news-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>
    </motion.div>
  )
}
