import { useRef } from 'react'
import { ArrowUpRight, Crown, Star } from 'lucide-react'
import { BRAND, PACKET_SRC, waLink } from '../config'
import { SnackPieces } from './SnackPieces'
import { ConeMockup } from './PackagingMockups'

function TiltCard({ children, className = '' }) {
  const ref = useRef()
  const glare = useRef()
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    el.style.transform = `perspective(1000px) rotateX(${(0.5 - py) * 12}deg) rotateY(${(px - 0.5) * 14}deg) translateZ(0)`
    glare.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(241,214,122,0.18), transparent 55%)`
  }
  const onLeave = () => {
    ref.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
    glare.current.style.background = 'transparent'
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}
    >
      {children}
      <div ref={glare} className="pointer-events-none absolute inset-0 rounded-2xl" />
    </div>
  )
}

function ChocolateArt() {
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full">
      <defs>
        <radialGradient id="bowl" cx="0.5" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#2a2a2a" />
          <stop offset="1" stopColor="#0a0a0a" />
        </radialGradient>
        <linearGradient id="rim" x1="0" x2="1">
          <stop offset="0" stopColor="#9C7C1F" />
          <stop offset="0.5" stopColor="#F1D67A" />
          <stop offset="1" stopColor="#9C7C1F" />
        </linearGradient>
      </defs>
      <g transform="translate(100 90) scale(1.25) translate(-100 -90)">
        <SnackPieces fillingKey="choco" x={40} y={55} width={120} height={45} count={46} shape="dome" seed={21} />
      </g>
      <path d="M30 100 Q100 175 170 100 Z" fill="url(#bowl)" />
      <ellipse cx="100" cy="100" rx="70" ry="9" fill="none" stroke="url(#rim)" strokeWidth="3" />
      <path d="M60 70 q10 -12 20 0 t20 0 t20 0 t20 0" stroke="#5A3420" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.9" />
    </svg>
  )
}

function ThaalArt() {
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-x-[6%] bottom-[8%] h-[30%] rounded-[50%] bg-gradient-to-b from-[#F1D67A] via-[#D4AF37] to-[#7a5f15] shadow-[0_20px_40px_rgba(0,0,0,0.6)]" />
      <div className="absolute inset-x-[10%] bottom-[11%] h-[24%] rounded-[50%] border border-[#7a5f15]/60 bg-gradient-to-b from-[#c9a23a] to-[#9C7C1F]" />
      <div className="absolute bottom-[18%] left-[12%] h-[62%] -rotate-12">
        <ConeMockup name="Team Bride" date="Mehndi Night" filling="shahi" />
      </div>
      <div className="absolute bottom-[20%] left-1/2 h-[72%] -translate-x-1/2">
        <ConeMockup name="Nimra ki Mayun" date="September 27" filling="royal" />
      </div>
      <div className="absolute bottom-[18%] right-[12%] h-[62%] rotate-12">
        <ConeMockup name="Hashim & Anam" date="Nikah" filling="choco" />
      </div>
    </div>
  )
}

const PRODUCTS = [
  {
    key: 'shahi',
    badge: 'Bestseller',
    title: '100g Signature Shahi Nimko',
    desc: 'Our royal house blend of golden sev, spiced peanuts and daal moth — sealed fresh in the matte-black MKN ziplock pouch.',
    price: 'From Rs. 120',
    visual: (
      <div className="relative flex h-full items-center justify-center">
        <div className="relative h-full overflow-hidden rounded-xl border border-gold/25 shadow-[0_25px_40px_-10px_rgba(0,0,0,0.9)]">
          <img src={PACKET_SRC} alt="MKN 100g Signature Shahi Nimko pouch" className="h-full w-auto object-cover transition-transform duration-700 group-hover:scale-110" />
        </div>
      </div>
    ),
    bg: 'from-[#1c1c1c] via-[#0f0f0f] to-black',
  },
  {
    key: 'choco',
    badge: 'Luxury',
    title: 'Chocolate-Coated Luxury Dry Fruits',
    desc: 'Velvety dark & milk chocolate enrobing slow-roasted almonds and cashews. An indulgent gift for every occasion.',
    price: 'From Rs. 170',
    visual: <ChocolateArt />,
    bg: 'from-choco/70 via-[#24140f] to-black',
  },
  {
    key: 'thaal',
    badge: 'Bespoke',
    title: 'Custom Wedding & Mehndi Thaal Bundle',
    desc: 'Personalised emerald cones and royal favor cards, styled for mehndi thaals, nikah tables and dholki nights.',
    price: 'From Rs. 150 / pc',
    visual: <ThaalArt />,
    bg: 'from-emerald-royal/70 via-[#03241b] to-black',
  },
]

export default function SignatureProducts() {
  return (
    <section id="signature" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Retail &amp; Gifting</p>
            <h2 className="section-title mt-4">
              Signature <span className="gold-text">Packs</span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-400">
            Crafted in small batches with premium ingredients — every pack is a little treasure. Tap any pack to order
            instantly on WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <TiltCard key={p.key} className="reveal">
              <article className="panel flex h-full flex-col overflow-hidden transition-colors duration-300 group-hover:border-gold/50">
                <div className={`theme-dark relative h-72 bg-gradient-to-b ${p.bg} p-6`}>
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08),transparent_60%)]" />
                  <span className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-gold/40 bg-obsidian/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold">
                    <Crown size={12} /> {p.badge}
                  </span>
                  <div className="relative h-full [transform:translateZ(40px)]">{p.visual}</div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <h3 className="mt-3 font-royal text-xl font-bold text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-400">{p.desc}</p>
                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-semibold text-gold">{p.price}</span>
                    <a
                      href={waLink(`Assalam-o-Alaikum ${BRAND.short}! I'd like to order: ${p.title}. Please share price & delivery details.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline px-4 py-2 text-sm"
                    >
                      Order Now <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}
