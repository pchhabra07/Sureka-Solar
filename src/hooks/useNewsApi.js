import { useState, useCallback } from 'react'

const API_KEY = import.meta.env.VITE_NEWSAPI_KEY || 'YOUR_NEWSAPI_KEY'
const BASE_URL = 'https://newsapi.org/v2/everything'
const PAGE_SIZE = 9

// Static fallback articles in case API fails
const fallbackArticles = [
  {
    title: 'India Surpasses 100 GW Solar Capacity Milestone',
    description: 'India has achieved a historic milestone by crossing 100 GW of installed solar capacity, cementing its position as the world\'s third-largest solar power market. Government subsidies and private investment have accelerated adoption across residential and commercial sectors.',
    url: '#',
    urlToImage: null,
    source: { name: 'Energy World' },
    publishedAt: '2025-04-28T10:00:00Z',
  },
  {
    title: 'New MNRE Policy Reduces Solar Import Duties by 40%',
    description: 'The Ministry of New and Renewable Energy has announced a significant reduction in import duties on solar panel components, expected to lower installation costs by up to 25% for end consumers. Industry experts predict a surge in residential adoptions.',
    url: '#',
    urlToImage: null,
    source: { name: 'LiveMint' },
    publishedAt: '2025-04-25T08:30:00Z',
  },
  {
    title: 'Breakthrough in Perovskite Solar Cell Efficiency Reaches 33.7%',
    description: 'Researchers at IIT Delhi have achieved a record-breaking 33.7% efficiency in perovskite-silicon tandem solar cells, potentially revolutionizing the next generation of solar panels with higher power output at lower manufacturing costs.',
    url: '#',
    urlToImage: null,
    source: { name: 'Science Daily' },
    publishedAt: '2025-04-22T14:15:00Z',
  },
  {
    title: 'Rajasthan Launches 10 GW Ultra Mega Solar Park',
    description: 'The Rajasthan state government has inaugurated the country\'s largest ultra mega solar park with a planned capacity of 10 GW. The park is expected to generate enough clean energy to power 7 million homes annually.',
    url: '#',
    urlToImage: null,
    source: { name: 'The Economic Times' },
    publishedAt: '2025-04-18T09:00:00Z',
  },
  {
    title: 'Tesla Energy Storage Systems Now Available for Indian Solar Installations',
    description: 'Tesla Powerwall and Megapack battery storage systems are now officially available for Indian solar installations, enabling homeowners and businesses to store excess solar energy and achieve true energy independence.',
    url: '#',
    urlToImage: null,
    source: { name: 'TechCrunch' },
    publishedAt: '2025-04-15T16:45:00Z',
  },
  {
    title: 'PM-KUSUM Scheme Extended: 5 Million Farmers to Get Solar Pumps by 2027',
    description: 'The central government has extended the PM-KUSUM scheme with an ambitious target of installing 5 million solar-powered agricultural pumps by 2027. The scheme offers 60% subsidies to farmers transitioning from diesel to solar irrigation.',
    url: '#',
    urlToImage: null,
    source: { name: 'NDTV' },
    publishedAt: '2025-04-10T11:20:00Z',
  },
]

export default function useNewsApi() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  const fetchNews = useCallback(async (pageNum = 1) => {
    setLoading(true)
    setError(null)

    try {
      if (API_KEY === 'YOUR_NEWSAPI_KEY') {
        throw new Error('No API key configured')
      }

      const response = await fetch(
        `${BASE_URL}?q=solar+energy+panels&sortBy=publishedAt&language=en&pageSize=${PAGE_SIZE}&page=${pageNum}&apiKey=${API_KEY}`
      )

      if (!response.ok) throw new Error('API request failed')

      const data = await response.json()

      if (data.status !== 'ok') throw new Error(data.message || 'API error')

      const validArticles = (data.articles || []).filter(
        a => a.title && a.title !== '[Removed]' && a.description
      )

      if (pageNum === 1) {
        setArticles(validArticles)
      } else {
        setArticles(prev => [...prev, ...validArticles])
      }

      setHasMore(validArticles.length >= PAGE_SIZE)
      setPage(pageNum)
    } catch (err) {
      console.warn('NewsAPI fetch failed, using fallback articles:', err.message)
      setError(err.message)
      if (pageNum === 1) {
        setArticles(fallbackArticles)
      }
      setHasMore(false)
    } finally {
      setLoading(false)
    }
  }, [])

  const loadMore = useCallback(() => {
    fetchNews(page + 1)
  }, [fetchNews, page])

  return { articles, loading, error, hasMore, fetchNews, loadMore }
}
