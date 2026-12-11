function ridge(base: number, height: number, step: number) {
  let d = `M0 900 L0 ${base}`
  for (let x = 0; x <= 1440; x += step) {
    const h = height * (0.6 + 0.4 * Math.abs(Math.sin(x * 0.037)))
    d += ` L${x + step * 0.25} ${base - h * 0.45} L${x + step * 0.2} ${base - h * 0.4} L${x + step / 2} ${base - h} L${x + step * 0.8} ${base - h * 0.4} L${x + step * 0.75} ${base - h * 0.45} L${x + step} ${base}`
  }
  return `${d} L1500 900 Z`
}

function waves(y: number, size: number, shift: number) {
  let d = `M${shift - size} 900 L${shift - size} ${y}`
  for (let x = shift - size; x < 1480; x += size) {
    d += ` C${x + size * 0.3} ${y} ${x + size * 0.45} ${y - size * 0.42} ${x + size * 0.68} ${y - size * 0.34}`
    d += ` C${x + size * 0.86} ${y - size * 0.26} ${x + size * 0.74} ${y - size * 0.08} ${x + size * 0.62} ${y - size * 0.16}`
    d += ` C${x + size * 0.68} ${y + size * 0.02} ${x + size * 0.86} ${y} ${x + size} ${y}`
  }
  return `${d} L1600 900 Z`
}

export default function Scene() {
  return (
    <svg className="scene" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <circle className="orb-halo" cx="1335" cy="135" r="105" />
      <circle className="orb" cx="1335" cy="135" r="62" />
      <path className="peak" d="M330 760 L560 420 L615 470 L720 250 L800 400 L850 360 L1120 760 Z" />
      <path className="snow" d="M720 250 L760 325 L732 312 L715 345 L695 310 L675 335 Z" />
      <path className="ridge-far" d={ridge(690, 100, 52)} />
      <path className="ridge-near" d={ridge(760, 150, 80)} />
      <path className="wave-1" d={waves(800, 190, 40)} />
      <path className="wave-2" d={waves(845, 160, 110)} />
      <path className="wave-3" d={waves(890, 140, 0)} />
    </svg>
  )
}
