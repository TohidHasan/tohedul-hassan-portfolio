import { useRef, useState, type KeyboardEvent } from 'react'
import { routes } from '../data/profile'

export function RouteMap() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const route = routes[active]

  function onKeyDown(e: KeyboardEvent) {
    const last = routes.length - 1
    const next = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="routes">
      <div className="tabs" role="tablist" aria-label="Payment routes" onKeyDown={onKeyDown}>
        {routes.map((r, i) => (
          <button
            key={r.id}
            ref={(el) => { tabs.current[i] = el }}
            type="button"
            role="tab"
            id={`tab-${r.id}`}
            aria-selected={i === active}
            aria-controls="route-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="route-panel" id="route-panel" role="tabpanel" aria-labelledby={`tab-${route.id}`} tabIndex={0}>
        {/* The key restarts the line animation whenever the route changes. */}
        <div className="map" key={route.id}>
          <ul className="stops stops-from" aria-label="From">
            {route.from.map((s) => <li key={s}><span>{s}</span></li>)}
          </ul>
          <div className="hub">
            <strong>{route.via}</strong>
            <span>{route.viaNote}</span>
          </div>
          <ul className="stops stops-to" aria-label="To">
            {route.to.map((s) => <li key={s}><span>{s}</span></li>)}
          </ul>
        </div>
        <p className="route-text">{route.text}</p>
      </div>
    </div>
  )
}
