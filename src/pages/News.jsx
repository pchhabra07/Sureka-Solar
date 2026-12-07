import { useEffect, useState } from 'react'
import useNewsApi from '../hooks/useNewsApi'
const topics = { All: [], Technology: ['panel','technology','cell'], Policy: ['policy','tariff','government'], Markets: ['market','price','cost'], Installations: ['rooftop','installation','plant'] }
const guides = [
  ['Technology','Solar photovoltaics','How a photovoltaic cell turns sunlight into electricity.','https://www.energy.gov/eere/solar/solar-photovoltaic-technology-basics','U.S. Department of Energy'],
  ['Installations','National Portal for Rooftop Solar','The official portal for residential rooftop solar applications in India.','https://www.pmsuryaghar.gov.in/','PM Surya Ghar'],
  ['Policy','Solar energy in India','Programmes and updates from the Ministry of New and Renewable Energy.','https://mnre.gov.in/en/solar-overview/','MNRE']
]
export default function News() {
  const {articles,loading,hasMore,fetchNews,loadMore}=useNewsApi()
  const [topic,setTopic]=useState('All')
  useEffect(()=>{fetchNews(1)},[fetchNews])
  const live=articles.filter(a=>a.url && a.url!=='#')
  const rows=live.length ? live.filter(a=> topic==='All'||topics[topic].some(k=>(a.title+' '+a.description).toLowerCase().includes(k))).map(a=>[a.source?.name,a.title,a.description,a.url,'Read article']) : guides.filter(g=>topic==='All'||g[0]===topic)
  return <section className="shell page"><span className="kicker"><i/> Resources</span><h1>The solar <em>journal.</em></h1><h2>{live.length?'Industry news':'Rooftop reading'}</h2>
    <div className="filters">{Object.keys(topics).filter(k=>live.length || k==='All' || guides.some(g=>g[0]===k)).map(k=><button key={k} aria-pressed={topic===k} onClick={()=>setTopic(k)}>{k}</button>)}</div>
    {loading && !articles.length ? <p role="status">Loading articles…</p> : <div className="reading">{rows.map(([category,title,body,url,source])=><article key={url}><span className="kicker">{category}</span><div><h3><a href={url}>{title}</a></h3><p>{body}</p></div><a className="text-link" href={url}>{source}</a></article>)}{!rows.length && <p>No articles in this category.</p>}</div>}
    {live.length>0 && hasMore && topic==='All' && <button className="btn" disabled={loading} onClick={loadMore}>{loading?'Loading…':'More articles'}</button>}</section>
}
