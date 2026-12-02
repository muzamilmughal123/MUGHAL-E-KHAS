import { useState } from 'react'
import { Boxes, Building2, Check, PartyPopper, Send, Store, Truck, BadgePercent, PackageCheck } from 'lucide-react'
import { BRAND, waLink } from '../config'

const AUDIENCES = [
  {
    key: 'events',
    icon: PartyPopper,
    title: 'Wedding & Event Planners',
    desc: 'Decorators, planners and caterers — bespoke favors, thaal setups and branded cones delivered on schedule.',
  },
  {
    key: 'retail',
    icon: Store,
    title: 'Karyana & Supermarkets',
    desc: 'Stock MKN signature pouches with healthy retail margins, display-ready cartons and reliable restocking.',
  },
]

const PERKS = [
  { icon: BadgePercent, text: 'Tiered wholesale pricing' },
  { icon: PackageCheck, text: 'Free sample kits for verified partners' },
  { icon: Truck, text: 'Nationwide delivery & bulk dispatch' },
  { icon: Boxes, text: 'Custom branding & private label' },
]

const INTERESTS = ['Wholesale rates', 'Sample kit', 'Event favors', 'Private label']

const initial = { name: '', business: '', type: 'Wedding / Event Planner', city: '', phone: '', volume: '100 – 500 pcs', notes: '' }

export default function B2BSection() {
  const [form, setForm] = useState(initial)
  const [interests, setInterests] = useState(['Wholesale rates', 'Sample kit'])
  const [errors, setErrors] = useState({})

  const update = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const toggle = (i) => setInterests((arr) => (arr.includes(i) ? arr.filter((x) => x !== i) : [...arr, i]))

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Required'
    if (!form.business.trim()) er.business = 'Required'
    if (!form.city.trim()) er.city = 'Required'
    if (!/^[+\d][\d\s-]{9,}$/.test(form.phone.trim())) er.phone = 'Enter a valid phone number'
    setErrors(er)
    if (Object.keys(er).length) return

    const text = [
      `*B2B / Wholesale Inquiry — ${BRAND.short}*`,
      '',
      `*Name:* ${form.name}`,
      `*Business:* ${form.business}`,
      `*Business Type:* ${form.type}`,
      `*City:* ${form.city}`,
      `*Phone:* ${form.phone}`,
      `*Expected Monthly Volume:* ${form.volume}`,
      `*Interested In:* ${interests.length ? interests.join(', ') : '-'}`,
      form.notes.trim() ? `*Notes:* ${form.notes.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n')
    window.open(waLink(text), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="b2b" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-choco/25 to-obsidian [.light_&]:via-choco/10" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div className="reveal">
          <p className="eyebrow">Bulk &amp; B2B</p>
          <h2 className="section-title mt-4">
            Partner with <span className="gold-text">MKN</span>
          </h2>
          <p className="mt-4 max-w-lg text-neutral-400">
            Whether you are styling a 500-guest baraat or stocking shelves in your store, get wholesale rates, sample
            kits and dedicated support from our team.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {AUDIENCES.map(({ key, icon: Icon, title, desc }) => (
              <div key={key} className="panel p-5 transition hover:border-gold/50">
                <div className="inline-flex rounded-xl bg-gold/10 p-3 text-gold">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-royal text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{desc}</p>
              </div>
            ))}
          </div>

          <ul className="mt-8 space-y-3">
            {PERKS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-neutral-300">
                <span className="rounded-full border border-gold/30 p-1.5 text-gold">
                  <Icon size={14} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={submit} noValidate className="reveal panel space-y-5 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Building2 className="text-gold" size={22} />
            <h3 className="font-royal text-xl font-bold text-white">Wholesale &amp; Sample Inquiry</h3>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Your name" error={errors.name}>
              <input className="field" value={form.name} onChange={update('name')} placeholder="Full name" />
            </Field>
            <Field label="Business name" error={errors.business}>
              <input className="field" value={form.business} onChange={update('business')} placeholder="e.g. Royal Events Co." />
            </Field>
            <Field label="Business type">
              <select className="field" value={form.type} onChange={update('type')}>
                <option>Wedding / Event Planner</option>
                <option>Decorator / Caterer</option>
                <option>Karyana Store</option>
                <option>Supermarket / Mart</option>
                <option>Corporate Gifting</option>
                <option>Other</option>
              </select>
            </Field>
            <Field label="City" error={errors.city}>
              <input className="field" value={form.city} onChange={update('city')} placeholder="e.g. Lahore" />
            </Field>
            <Field label="Phone / WhatsApp" error={errors.phone}>
              <input className="field" type="tel" value={form.phone} onChange={update('phone')} placeholder="03XX XXXXXXX" />
            </Field>
            <Field label="Monthly volume">
              <select className="field" value={form.volume} onChange={update('volume')}>
                <option>100 – 500 pcs</option>
                <option>500 – 2,000 pcs</option>
                <option>2,000 – 10,000 pcs</option>
                <option>10,000+ pcs</option>
              </select>
            </Field>
          </div>

          <div>
            <p className="label">Interested in</p>
            <div className="flex flex-wrap gap-2">
              {INTERESTS.map((i) => {
                const on = interests.includes(i)
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => toggle(i)}
                    aria-pressed={on}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition ${
                      on ? 'border-gold bg-gold text-ink' : 'border-gold/25 text-neutral-300 hover:border-gold/60'
                    }`}
                  >
                    {on && <Check size={12} />} {i}
                  </button>
                )
              })}
            </div>
          </div>

          <Field label="Notes (optional)">
            <textarea className="field min-h-[96px] resize-y" value={form.notes} onChange={update('notes')} placeholder="Event date, product mix, delivery timeline…" />
          </Field>

          <button type="submit" className="btn-gold w-full py-4">
            <Send size={18} /> Send Inquiry on WhatsApp
          </button>
          <p className="text-center text-xs text-neutral-500">Our partnerships team typically replies within a few hours.</p>
        </form>
      </div>
    </section>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="label flex justify-between">
        {label}
        {error && <span className="normal-case tracking-normal text-red-400">{error}</span>}
      </span>
      {children}
    </label>
  )
}
