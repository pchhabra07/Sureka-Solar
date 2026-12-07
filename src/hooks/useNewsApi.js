import { useState, useCallback } from 'react'

const API_KEY = import.meta.env.VITE_NEWSAPI_KEY || 'YOUR_NEWSAPI_KEY'
const BASE_URL = 'https://newsapi.org/v2/everything'
const PAGE_SIZE = 9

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

      setError(err.message)
      if (pageNum === 1) {
        setArticles([])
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
