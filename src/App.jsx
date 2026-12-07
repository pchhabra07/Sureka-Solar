import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Brand from './components/Brand'
import Footer from './components/Footer'
import { company } from './company'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'

function Navigation() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="mast"><div className="shell mast-inner">
    <Brand />
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    <nav id="primary-nav" aria-label="Main navigation" className={open ? 'nav open' : 'nav'} onClick={close} onKeyDown={event => { if (event.key === 'Escape') { close(); document.querySelector('.menu-toggle')?.focus() } }}>
      <NavLink end to="/">Home</NavLink><NavLink to="/about">About us</NavLink>
      <NavLink className="btn nav-action" to="/contact">Talk to us</NavLink>
    </nav>
  </div></header>
}

export default function App() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
    const title = {'/':'Rooftop Solar','/about':'About Us','/contact':'Contact Us'}
    document.title = company.name + ' | ' + (title[pathname] || 'Page not found')
  }, [pathname,hash,search])
  return <><a className="skip" href="#content">Skip to content</a><Navigation key={pathname}/>
    <main id="content"><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/news" element={<Navigate to="/" replace/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<section className="shell page"><h1>Page not found</h1><Link to="/">Return home</Link></section>}/></Routes></main>
    <Footer />
  </>
}
