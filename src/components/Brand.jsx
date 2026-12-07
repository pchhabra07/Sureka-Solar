import { Link } from 'react-router-dom'
import { company } from '../company'

export default function Brand() {
  return <Link to="/" className="brand" aria-label={company.name + ' home'}>
    <span className="brand-mark"><img src="/sureka-instagram.jpg" alt="" /></span>
    <span>{company.name}</span>
  </Link>
}
