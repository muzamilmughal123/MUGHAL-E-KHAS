import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { CalendarHeart, Check, Gift, IceCreamCone, Minus, Package, Plus, Send, Type } from 'lucide-react'
import { BRAND, formatPKR, waLink } from '../config'
import { FILLINGS, getFilling } from '../data/fillings'
import { FillingSwatch } from './SnackPieces'
import { CardMockup, ConeMockup, PouchMockup } from './PackagingMockups'

const MIN_QTY = 20
const MAX_QTY = 500

const PACKAGING = [
  {
    key: 'cone',
    name: 'Mehndi Prop Cone',
    short: 'Mehndi Cone',
    desc: 'Festive emerald & gold cone for mehndi thaals',
    price: 150,
    icon: IceCreamCone,
  },
  {
    key: 'card',
    name: 'Nikah / Wedding Favor Card',
    short: 'Nikah Card',
    desc: 'Black & gold royal card, ribbon bow + snack pouch',
    price: 220,
    icon: Gift,
  },
  {
    key: 'pouch',
    name: '100g Signature Ziplock Pouch',
    short: 'Signature Pouch',
    desc: 'Our signature pouch with a custom event sticker',
    price: 120,
    icon: Package,
  },
]

const clampQty = (n) => Math.min(MAX_QTY, Math.max(MIN_QTY, Math.round(Number(n) || MIN_QTY)))

export default function EventCustomizer() {
  const [packaging, setPackaging] = useState('cone')
  const [filling, setFilling] = useState('shahi')
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [qty, setQty] = useState(100)
  const [qtyInput, setQtyInput] = useState('100')
  const [error, setError] = useState('')
  const previewRef = useRef()

  const pack = PACKAGING.find((p) => p.key === packaging)
  const fill = getFilling(filling)
  const unit = pack.price + fill.addOn
  const total = unit * qty

  const displayName = name.trim() || 'Hashim & Anam'
  const displayDate = date.trim() || 'September 27'

  useEffect(() => {
    if (!previewRef.current) return
    gsap.fromTo(
      previewRef.current,
      { opacity: 0, y: 24, rotateY: -12, scale: 0.96 },
      { opacity: 1, y: 0, rotateY: 0, scale: 1, duration: 0.7, ease: 'power3.out' },
    )
  }, [packaging])

  useEffect(() => {
    if (!previewRef.current) return
    gsap.fromTo(previewRef.current, { scale: 0.98 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' })
  }, [filling])

  const setQuantity = (n) => {
    const q = clampQty(n)
    setQty(q)
    setQtyInput(String(q))
  }

  const message = useMemo(
    () =>
      [
        `*New Custom Event Order — ${BRAND.short}*`,
        '',
        `*Packaging:* ${pack.name} (${formatPKR(pack.price)}/pc)`,
        `*Filling:* ${fill.name}${fill.addOn ? ` (+${formatPKR(fill.addOn)}/pc)` : ''}`,
        `*Custom Text:* ${name.trim() || '-'}`,
        `*Date / Tagline:* ${date.trim() || '-'}`,
        `*Quantity:* ${qty} pcs`,
        `*Unit Price:* ${formatPKR(unit)}`,
        `*Estimated Total:* ${formatPKR(total)}`,
        '',
        'Please confirm availability and delivery details. JazakAllah!',
      ].join('\n'),
    [pack, fill, name, date, qty, unit, total],
  )

  const sendOrder = () => {
    if (!name.trim()) {
      setError('Please add the event / couple name to personalise your favors.')
      return
    }
    setError('')
    window.open(waLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="customizer" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-emerald-royal/20 to-obsidian" />
      <div className="mughal-pattern pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="eyebrow">Our Signature USP</p>
          <h2 className="section-title mt-4">
            Design Your <span className="gold-text">Event Favor</span>
          </h2>
          <p className="mt-4 text-neutral-400">
            Mehndi cones, Nikah favor cards and signature pouches — personalised with your names, date and favourite
            filling. See it live, then send your order straight to WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          {/* Controls */}
          <div className="reveal panel space-y-8 p-6 sm:p-8">
            <div>
              <p className="label">1. Packaging style</p>
              <div className="grid gap-3 sm:grid-cols-3">
                {PACKAGING.map((p) => {
                  const Icon = p.icon
                  const active = p.key === packaging
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setPackaging(p.key)}
                      aria-pressed={active}
                      className={`group relative rounded-xl border p-4 text-left transition-all duration-300 ${
                        active
                          ? 'border-gold bg-gold/10 shadow-gold'
                          : 'border-gold/15 bg-obsidian/50 hover:border-gold/50'
                      }`}
                    >
                      {active && (
                        <span className="absolute right-3 top-3 rounded-full bg-gold p-0.5 text-ink">
                          <Check size={12} />
                        </span>
                      )}
                      <Icon className={active ? 'text-gold' : 'text-neutral-400 group-hover:text-gold'} size={22} />
                      <p className="mt-3 text-sm font-semibold text-white">{p.name}</p>
                      <p className="mt-1 text-xs leading-snug text-neutral-500">{p.desc}</p>
                      <p className="mt-2 text-sm font-semibold text-gold">{formatPKR(p.price)}/pc</p>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="label">2. Snack / gourmet filling</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {FILLINGS.map((f) => {
                  const active = f.key === filling
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setFilling(f.key)}
                      aria-pressed={active}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-300 ${
                        active ? 'border-gold bg-gold/10' : 'border-gold/15 bg-obsidian/50 hover:border-gold/50'
                      }`}
                    >
                      <FillingSwatch fillingKey={f.key} className="h-10 w-16 shrink-0 rounded-lg bg-black/40" />
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-white">{f.name}</span>
                        <span className="block text-xs text-neutral-500">{f.desc}</span>
                        {f.addOn > 0 && (
                          <span className="mt-1 inline-block rounded-full bg-choco px-2 py-0.5 text-[10px] font-semibold text-gold-light">
                            +{formatPKR(f.addOn)} add-on
                          </span>
                        )}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <p className="label">3. Personalisation</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="relative block">
                  <Type size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" />
                  <input
                    className="field pl-11"
                    maxLength={28}
                    placeholder='e.g. "Hashim & Anam"'
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      if (error) setError('')
                    }}
                    aria-label="Event or couple name"
                  />
                </label>
                <label className="relative block">
                  <CalendarHeart size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/60" />
                  <input
                    className="field pl-11"
                    maxLength={30}
                    placeholder='e.g. "September 27"'
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Event date or tagline"
                  />
                </label>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <p className="label !mb-0">4. Quantity</p>
                <span className="text-xs text-neutral-500">
                  Min {MIN_QTY} · Max {MAX_QTY} pcs
                </span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <input
                  type="range"
                  min={MIN_QTY}
                  max={MAX_QTY}
                  step={5}
                  value={qty}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="h-2 flex-1 cursor-pointer"
                  aria-label="Quantity slider"
                />
                <div className="flex items-center rounded-xl border border-gold/30 bg-obsidian/70">
                  <button type="button" aria-label="Decrease" className="p-2.5 text-gold hover:text-white" onClick={() => setQuantity(qty - 5)}>
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    min={MIN_QTY}
                    max={MAX_QTY}
                    value={qtyInput}
                    onChange={(e) => {
                      setQtyInput(e.target.value)
                      const n = Number(e.target.value)
                      if (n >= MIN_QTY && n <= MAX_QTY) setQty(Math.round(n))
                    }}
                    onBlur={() => setQuantity(qtyInput)}
                    className="w-16 bg-transparent text-center font-semibold text-white outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                    aria-label="Quantity"
                  />
                  <button type="button" aria-label="Increase" className="p-2.5 text-gold hover:text-white" onClick={() => setQuantity(qty + 5)}>
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-gold/20 bg-obsidian/60 p-5">
              <div className="flex justify-between text-sm text-neutral-400">
                <span>{pack.name}</span>
                <span>{formatPKR(pack.price)}</span>
              </div>
              {fill.addOn > 0 && (
                <div className="mt-2 flex justify-between text-sm text-neutral-400">
                  <span>Chocolate dry fruits add-on</span>
                  <span>+{formatPKR(fill.addOn)}</span>
                </div>
              )}
              <div className="mt-2 flex justify-between text-sm text-neutral-400">
                <span>Quantity</span>
                <span>× {qty}</span>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-gold/15 pt-4">
                <span className="text-sm text-neutral-300">Estimated total</span>
                <span className="font-royal text-3xl font-bold text-gold">{formatPKR(total)}</span>
              </div>
            </div>

            {error && <p className="-mt-4 text-sm text-red-400">{error}</p>}
            <button type="button" onClick={sendOrder} className="btn-gold w-full py-4 text-base">
              <Send size={18} /> Send Custom Order on WhatsApp
            </button>
          </div>

          {/* Live preview */}
          <div className="reveal lg:sticky lg:top-24 lg:self-start">
            <div className="panel relative overflow-hidden p-6 sm:p-8">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.14),transparent_60%)]" />
              <div className="relative flex items-center justify-between">
                <p className="eyebrow">Live Mockup</p>
                <span className="rounded-full border border-gold/30 px-3 py-1 text-xs text-gold">{formatPKR(unit)}/pc</span>
              </div>
              <div className="relative mt-6 flex h-[460px] items-center justify-center [perspective:1200px] sm:h-[520px]">
                <div ref={previewRef} className="theme-dark h-full w-full py-6">
                  {packaging === 'cone' && <ConeMockup name={displayName} date={displayDate} filling={filling} />}
                  {packaging === 'card' && <CardMockup name={displayName} date={displayDate} filling={filling} />}
                  {packaging === 'pouch' && <PouchMockup name={displayName} date={displayDate} filling={filling} />}
                </div>
              </div>
              <div className="relative mt-4 grid grid-cols-3 gap-3 border-t border-gold/15 pt-5 text-center text-xs">
                <div>
                  <p className="text-neutral-500">Packaging</p>
                  <p className="mt-1 font-semibold text-white">{pack.short}</p>
                </div>
                <div>
                  <p className="text-neutral-500">Filling</p>
                  <p className="mt-1 font-semibold text-white">{fill.short}</p>
                </div>
                <div>
                  <p className="text-neutral-500">Quantity</p>
                  <p className="mt-1 font-semibold text-white">{qty} pcs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
