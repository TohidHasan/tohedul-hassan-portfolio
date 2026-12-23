// The engraved rosette found around portraits on banknotes, drawn from sine waves.

const CX = 260
const CY = 300

function ring(rx: number, ry: number, amplitude: number, petals: number, phase: number) {
  const steps = 360
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const wave = amplitude * Math.sin(petals * t + phase)
    const x = CX + (rx + wave) * Math.cos(t)
    const y = CY + (ry + wave) * Math.sin(t)
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
  }
  return d + 'Z'
}

const phases = (count: number) => Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2)

const outer = phases(12).map((p) => ring(218, 258, 26, 18, p))
const inner = phases(8).map((p) => ring(190, 230, 13, 30, p))

export function Portrait({ name }: { name: string }) {
  return (
    <div className="portrait">
      <svg viewBox="0 0 520 600" aria-hidden="true">
        <g className="rosette-outer">{outer.map((d, i) => <path key={i} d={d} />)}</g>
        <g className="rosette-inner">{inner.map((d, i) => <path key={i} d={d} />)}</g>
      </svg>
      <img src="/portrait.webp" width="720" height="900" alt={`Portrait of ${name}`} fetchPriority="high" />
    </div>
  )
}
