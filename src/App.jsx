import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Brand from './components/Brand'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import { missingPage, pagePath, pages, siteOrigin } from './routeMeta'

function Navigation() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  function escape(event) {
    if (open && event.key === 'Escape') {
      setOpen(false)
      toggle.current.focus()
    }
  }
  function leave(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }
  return <header className="mast"><div className="shell mast-inner">
    <Brand />
    <div onKeyDown={escape} onBlur={leave}>
      <button ref={toggle} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav id="primary-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'} onClick={() => setOpen(false)}>
        <NavLink end to="/">Home</NavLink><NavLink to="/about">About us</NavLink>
        <NavLink className="btn nav-action" to="/contact">Talk to us</NavLink>
      </nav>
    </div>
  </div></header>
}

function setHead(selector, tag, attributes) {
  const element = document.head.querySelector(selector)
  if (!attributes) { element?.remove(); return }
  const node = element || document.createElement(tag)
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value)
  if (!element) document.head.append(node)
}

export default function App() {
  const { pathname, hash } = useLocation()
  const previous = useRef({ pathname, hash })
  useEffect(() => {
    const path = pagePath(pathname)
    const meta = pages[path] || missingPage
    document.title = meta.title
    setHead('meta[name="description"]', 'meta', { name: 'description', content: meta.description })
    for (const key of ['title', 'description']) {
      setHead('meta[property="og:' + key + '"]', 'meta', { property: 'og:' + key, content: meta[key] })
    }
    const url = pages[path] && siteOrigin + path
    setHead('link[rel="canonical"]', 'link', url && { rel: 'canonical', href: url })
    setHead('meta[property="og:url"]', 'meta', url && { property: 'og:url', content: url })
    setHead('meta[name="robots"]', 'meta', !url && { name: 'robots', content: 'noindex' })
  }, [pathname])
  useEffect(() => {
    const changedPage = pathname !== previous.current.pathname
    const samePageAnchor = !changedPage && hash !== previous.current.hash
    const clearedHash = previous.current.hash && !hash
    previous.current = { pathname, hash }
    let id = hash.slice(1)
    try { id = decodeURIComponent(id) } catch { /* A fragment may contain a literal percent sign. */ }
    const target = id && document.getElementById(id)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ behavior: samePageAnchor ? 'auto' : 'instant' })
    } else if (changedPage || clearedHash) {
      document.getElementById('content').focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash])
  return <><a className="skip" href="#content">Skip to content</a><Navigation key={pathname}/>
    <main id="content" tabIndex={-1}><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/news" element={<Navigate to="/" replace/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<section className="shell page"><h1>Page not found</h1><Link to="/">Return home</Link></section>}/></Routes></main>
    <Footer />
  </>
}
