import { useId } from 'react'
import { LOGO_SRC, LOGO_ZOOM, PACKET_SRC } from '../config'
import Logo from './Logo'
import { getFilling } from '../data/fillings'
import { SnackPieces } from './SnackPieces'

const fitSize = (text, max, width, ratio = 0.62) =>
  Math.max(10, Math.min(max, width / (Math.max(text.length, 1) * ratio)))

export function ConeMockup({ name, date, filling }) {
  const id = useId().replace(/:/g, '')
  const nameSize = fitSize(name, 22, 200)
  return (
    <svg viewBox="0 0 300 440" className="h-full w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.6)]">
      <defs>
        <linearGradient id={`em-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#03291F" />
          <stop offset="0.45" stopColor="#0A6B50" />
          <stop offset="1" stopColor="#022019" />
        </linearGradient>
        <linearGradient id={`gd-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#9C7C1F" />
          <stop offset="0.5" stopColor="#F1D67A" />
          <stop offset="1" stopColor="#9C7C1F" />
        </linearGradient>
        <pattern id={`lat-${id}`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="22" height="22" fill="none" stroke="rgba(212,175,55,0.35)" strokeWidth="1" />
          <circle cx="11" cy="11" r="1.6" fill="rgba(241,214,122,0.6)" />
        </pattern>
        <clipPath id={`cone-${id}`}>
          <path d="M22 130 L278 130 L150 425 Z" />
        </clipPath>
        <clipPath id={`logo-${id}`}>
          <circle cx="150" cy="190" r="30" />
        </clipPath>
      </defs>

      <SnackPieces fillingKey={filling} x={36} y={58} width={228} height={82} count={70} shape="dome" seed={11} />

      <path d="M22 130 L278 130 L150 425 Z" fill={`url(#em-${id})`} />
      <g clipPath={`url(#cone-${id})`}>
        <rect x="0" y="120" width="300" height="320" fill={`url(#lat-${id})`} />
        <path d="M150 130 L150 425" stroke="rgba(0,0,0,0.25)" strokeWidth="18" />
      </g>
      <rect x="16" y="122" width="268" height="16" rx="3" fill={`url(#gd-${id})`} />
      <path d="M22 138 Q150 150 278 138" stroke="#F1D67A" strokeWidth="1" fill="none" opacity="0.6" />

      <circle cx="150" cy="190" r="34" fill="#0B0B0B" stroke={`url(#gd-${id})`} strokeWidth="3" />
      <image href={LOGO_SRC} x={150 - 30 * LOGO_ZOOM} y={190 - 30 * LOGO_ZOOM} width={60 * LOGO_ZOOM} height={60 * LOGO_ZOOM} clipPath={`url(#logo-${id})`} preserveAspectRatio="xMidYMid slice" />

      <path d="M14 238 L40 232 L40 268 L14 262 L24 250 Z" fill="#9C7C1F" />
      <path d="M286 238 L260 232 L260 268 L286 262 L276 250 Z" fill="#9C7C1F" />
      <rect x="34" y="228" width="232" height="44" rx="4" fill={`url(#gd-${id})`} />
      <text x="150" y={256 + nameSize * 0.12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize={nameSize} fill="#2A1A05">
        {name}
      </text>
      <text x="150" y="300" textAnchor="middle" fontFamily="'Playfair Display', serif" fontStyle="italic" fontSize={fitSize(date, 15, 110, 0.5)} fill="#F1D67A">
        {date}
      </text>
      <text x="150" y="330" textAnchor="middle" fontFamily="Cinzel, serif" fontSize="8" letterSpacing="2" fill="rgba(241,214,122,0.7)">
        MKN
      </text>
    </svg>
  )
}

export function CardMockup({ name, date, filling }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className="relative mx-auto aspect-[3/4.2] h-full max-h-full rounded-xl bg-gradient-to-br from-[#1a1a1a] via-[#0b0b0b] to-[#151515] p-3 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.8)]">
      <div className="relative flex h-full flex-col items-center rounded-lg border-2 border-gold/70 p-1">
        <div className="flex h-full w-full flex-col items-center rounded-md border border-gold/30 px-4 pt-10 text-center">
          <Logo alt="" className="h-14 w-14 border-2 border-gold sm:h-16 sm:w-16" />
          <p className="mt-3 text-[9px] uppercase tracking-[0.35em] text-gold/70">With love &amp; gratitude</p>
          <h4 className="gold-text mt-2 break-words font-royal text-xl font-bold leading-tight sm:text-2xl">{name}</h4>
          <p className="mt-1 font-display text-sm italic text-gold-light/90">{date}</p>
          <div className="my-3 h-px w-16 bg-gradient-to-r from-transparent via-gold to-transparent" />

          <div className="relative mt-auto mb-4 w-[70%]">
            <div className="absolute -top-2 left-1/2 h-4 w-10 -translate-x-1/2 rounded-sm bg-gold/80" />
            <div className="overflow-hidden rounded-lg border border-white/30 bg-white/[0.07] shadow-inner backdrop-blur-sm">
              <svg viewBox="0 0 160 70" className="block w-full">
                <SnackPieces fillingKey={filling} x={8} y={8} width={144} height={56} count={34} seed={3} />
                <rect x="0" y="0" width="160" height="70" fill={`url(#shine-${id})`} />
                <defs>
                  <linearGradient id={`shine-${id}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="rgba(255,255,255,0.25)" />
                    <stop offset="0.4" stopColor="rgba(255,255,255,0)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <p className="mt-2 text-[9px] uppercase tracking-widest text-neutral-400">{getFilling(filling).name}</p>
          </div>
        </div>
      </div>

      <svg viewBox="0 0 160 70" className="absolute -top-6 left-1/2 w-32 -translate-x-1/2 drop-shadow-lg">
        <defs>
          <linearGradient id={`rb-${id}`} x1="0" x2="1">
            <stop offset="0" stopColor="#9C7C1F" />
            <stop offset="0.5" stopColor="#F1D67A" />
            <stop offset="1" stopColor="#9C7C1F" />
          </linearGradient>
        </defs>
        <path d="M80 30 C55 0 20 5 28 28 C34 45 60 38 80 30 Z" fill={`url(#rb-${id})`} />
        <path d="M80 30 C105 0 140 5 132 28 C126 45 100 38 80 30 Z" fill={`url(#rb-${id})`} />
        <path d="M76 34 L60 68 L70 64 L74 70 L80 38 Z" fill="#B8922A" />
        <path d="M84 34 L100 68 L90 64 L86 70 L80 38 Z" fill="#B8922A" />
        <circle cx="80" cy="31" r="8" fill="#D4AF37" stroke="#7a5f15" strokeWidth="1" />
      </svg>
    </div>
  )
}

export function PouchMockup({ name, date, filling }) {
  return (
    <div className="relative mx-auto flex h-full items-center justify-center">
      <div className="relative aspect-[764/1024] h-full max-w-full overflow-hidden rounded-2xl border border-gold/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)]">
        <img src={PACKET_SRC} alt="MKN 100g signature pouch" className="h-full w-full object-cover" />
        <div className="absolute bottom-[10%] left-1/2 flex w-[52%] -translate-x-1/2 rotate-[-3deg] flex-col items-center rounded-xl border-2 border-gold bg-obsidian/95 px-3 py-2 text-center shadow-[0_10px_30px_rgba(0,0,0,0.7)]">
          <div className="flex items-center gap-2">
            <Logo alt="" className="h-6 w-6 border border-gold" />
            <span className="text-[8px] uppercase tracking-[0.3em] text-gold/80">Event Edition</span>
          </div>
          <p className="gold-text mt-1 w-full break-words font-royal text-sm font-bold leading-tight sm:text-base">{name}</p>
          <p className="font-display text-[11px] italic text-gold-light/90">{date}</p>
          <svg viewBox="0 0 120 22" className="mt-0.5 w-full">
            <SnackPieces fillingKey={filling} x={6} y={3} width={108} height={16} count={14} seed={5} />
          </svg>
        </div>
      </div>
    </div>
  )
}
