import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const links = [
  ['Payments', '#payments'],
  ['Projects', '#projects'],
  ['Services', '#services'],
  ['Experience', '#experience'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  const [current, setCurrent] = useState('')

  // Marks the nav link for whichever section sits just below the header.
  useEffect(() => {
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = links.filter(([, href]) => {
        const section = document.querySelector(href)
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35
      })
      setCurrent((atEnd ? links[links.length - 1] : passed[passed.length - 1])?.[1] ?? '')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [open])

  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage can be blocked; the theme still applies for this visit.
    }
    setDark(!dark)
  }

  return (
    <header className="site-header">
      <div className="wrap bar">
        <a className="brand" href="#top">{profile.shortName}</a>
        <nav id="site-nav" className={open ? 'open' : ''} aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} aria-current={current === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <button className="icon-button" type="button" onClick={toggleTheme} aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {dark ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
              </>
            ) : (
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
            )}
          </svg>
        </button>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
