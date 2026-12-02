// Deterministic SVG snack pieces used to visualise fillings in 2D mockups.
import { getFilling } from '../data/fillings'

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function Piece({ type, x, y, rot, color }) {
  const t = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)})`
  switch (type) {
    case 'sev':
      return <rect transform={t} x={-9} y={-2} width={18} height={4} rx={2} fill={color} />
    case 'peanut':
      return (
        <g transform={t}>
          <ellipse rx={7} ry={4.5} fill={color} />
          <ellipse rx={2.5} ry={1.3} cx={-2} cy={-1.5} fill="rgba(255,255,255,0.25)" />
        </g>
      )
    case 'almond':
      return (
        <g transform={t}>
          <ellipse rx={9} ry={5.5} fill={color} />
          <ellipse rx={3.5} ry={1.6} cx={-2.5} cy={-2.2} fill="rgba(255,255,255,0.35)" />
        </g>
      )
    case 'cashew':
      return (
        <path transform={t} d="M-9 -2 Q-6 -8 2 -6 Q9 -4 8 3 Q6 0 1 -1 Q-4 -2 -7 2 Z" fill={color} stroke="rgba(0,0,0,0.25)" strokeWidth={0.6} />
      )
    case 'fleck':
      return <ellipse transform={t} rx={2.4} ry={1.4} fill={color} />
    default:
      return <ellipse transform={t} rx={4.6} ry={3.6} fill={color} />
  }
}

/**
 * Renders filling pieces inside a region.
 * shape: 'rect' fills the box, 'dome' piles pieces into a mound.
 */
export function SnackPieces({ fillingKey, x = 0, y = 0, width, height, count = 40, shape = 'rect', seed = 7 }) {
  const f = getFilling(fillingKey)
  const rand = rng(seed + fillingKey.length * 131)
  const pool = f.pieces.flatMap((p) => Array(p.weight).fill(p))
  const items = []
  for (let i = 0; i < count; i++) {
    const p = pool[Math.floor(rand() * pool.length)]
    const px = rand()
    let py = rand()
    if (shape === 'dome') {
      const h = Math.sqrt(Math.max(0, 1 - (2 * px - 1) ** 2))
      py = 1 - py * h
    }
    items.push(
      <Piece
        key={i}
        type={p.type}
        x={x + px * width}
        y={y + py * height}
        rot={rand() * 360}
        color={p.colors[Math.floor(rand() * p.colors.length)]}
      />,
    )
  }
  return <g>{items}</g>
}

export function FillingSwatch({ fillingKey, className = '' }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden>
      <SnackPieces fillingKey={fillingKey} x={8} y={6} width={104} height={28} count={18} />
    </svg>
  )
}
