import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

const interests = ['Residential solar', 'Commercial solar', 'Industrial solar', 'Cleaning and maintenance', 'General enquiry']

export default function InterestSelect({ initialValue, onChange }) {
  const slug = value => value.trim().toLowerCase().replace(/\s+/g, '-')
  const match = interests.findIndex(interest => slug(interest) === slug(initialValue ?? interests[0]))
  const initialIndex = match < 0 ? interests.indexOf('General enquiry') : match
  const [selected, setSelected] = useState(initialIndex)
  const [active, setActive] = useState(initialIndex)
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const list = useRef(null)
  const search = useRef({ prefix: '', time: 0 })
  const id = useId()
  const optionId = index => id + '-option-' + index

  useLayoutEffect(() => {
    if (!open) return
    function positionList() {
      const field = root.current.getBoundingClientRect()
      const header = document.querySelector('.mast')?.getBoundingClientRect().bottom || 0
      const above = field.top - header - 8
      const below = window.innerHeight - field.bottom - 8
      const upwards = below < list.current.scrollHeight && above > below
      list.current.dataset.upwards = upwards
      list.current.style.maxHeight = Math.max(48, upwards ? above : below) + 'px'
    }
    positionList()
    window.addEventListener('resize', positionList)
    window.addEventListener('scroll', positionList, { passive: true })
    return () => {
      window.removeEventListener('resize', positionList)
      window.removeEventListener('scroll', positionList)
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const menu = list.current
    const option = menu.children[active]
    if (option.offsetTop < menu.scrollTop) menu.scrollTop = option.offsetTop
    else if (option.offsetTop + option.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = option.offsetTop + option.offsetHeight - menu.clientHeight
    }
  }, [open, active])

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!root.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  function choose(index) {
    setSelected(index)
    setActive(index)
    setOpen(false)
    if (index !== selected) onChange()
  }

  function handleKey(event) {
    if (event.ctrlKey || event.metaKey) return
    const { key } = event
    if (key === 'Tab') {
      if (open) choose(active)
      return
    }
    if (key === 'Escape') {
      if (open) { event.preventDefault(); setOpen(false) }
      return
    }
    if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      if (open) choose(active)
      else { setActive(selected); setOpen(true) }
      return
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(key)) {
      event.preventDefault()
      let next = selected
      if (key === 'Home') next = 0
      if (key === 'End') next = interests.length - 1
      if (open && key === 'ArrowDown') next = Math.min(active + 1, interests.length - 1)
      if (open && key === 'ArrowUp') next = Math.max(active - 1, 0)
      setActive(next)
      setOpen(true)
      return
    }
    if (key.length !== 1 || event.altKey) return
    const now = performance.now()
    const letter = key.toLowerCase()
    const previous = now - search.current.time < 650 ? search.current.prefix : ''
    const prefix = previous === letter ? letter : previous + letter
    search.current = { prefix, time: now }
    const start = open ? active : selected
    for (let offset = 1; offset <= interests.length; offset++) {
      const index = (start + offset) % interests.length
      if (interests[index].toLowerCase().startsWith(prefix)) {
        if (open) setActive(index)
        else choose(index)
        break
      }
    }
  }

  return <div ref={root} className="wide interest-field">
    <label id={id + '-label'} htmlFor={id}>I'm interested in</label>
    <input type="hidden" name="type" value={interests[selected]} />
    <button type="button" id={id} role="combobox" className="interest-trigger"
      aria-labelledby={id + '-label'} aria-expanded={open} aria-controls={id + '-list'}
      aria-haspopup="listbox" aria-activedescendant={open ? optionId(active) : undefined}
      onKeyDown={handleKey} onBlur={() => setOpen(false)}
      onClick={event => {
        event.currentTarget.focus({ preventScroll: true })
        setActive(selected)
        setOpen(!open)
      }}>
      {interests[selected]} <ChevronDown size={18} aria-hidden="true" />
    </button>
    <ul ref={list} id={id + '-list'} className="interest-options" role="listbox"
      aria-labelledby={id + '-label'} aria-hidden={!open} inert={!open}>
      {interests.map((interest, index) => <li key={interest} id={optionId(index)} role="option"
        aria-selected={selected === index} data-active={active === index}
        onPointerMove={() => setActive(index)}
        onMouseDown={event => event.preventDefault()} onClick={() => choose(index)}>
        {interest}{selected === index && <Check size={16} aria-hidden="true" />}
      </li>)}
    </ul>
  </div>
}
