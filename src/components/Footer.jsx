import { Instagram, Facebook, MapPin, MessageCircle, Phone } from 'lucide-react'
import { BRAND, WHATSAPP_NUMBER, waLink } from '../config'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative border-t border-gold/15 bg-footer">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-14 w-14 border border-gold/50" />
            <div>
              <p className="font-royal text-lg font-bold text-white">{BRAND.name}</p>
              <p className="font-display text-sm italic text-gold">{BRAND.tagline}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-500">
            Premium nimko, chocolate-coated dry fruits and bespoke event favors — made with royal recipes and delivered
            with love across Pakistan.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="rounded-full border border-gold/25 p-2.5 text-gold transition hover:bg-gold hover:text-ink">
                <Icon size={16} />
              </a>
            ))}
            <a href={waLink()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="rounded-full border border-gold/25 p-2.5 text-gold transition hover:bg-gold hover:text-ink">
              <MessageCircle size={16} />
            </a>
          </div>
        </div>

        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-neutral-400">
            <li><a className="hover:text-gold" href="#showcase">3D Showcase</a></li>
            <li><a className="hover:text-gold" href="#customizer">Event Customizer</a></li>
            <li><a className="hover:text-gold" href="#signature">Signature Packs</a></li>
            <li><a className="hover:text-gold" href="#b2b">Bulk &amp; B2B</a></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Contact</p>
          <ul className="mt-5 space-y-3 text-sm text-neutral-400">
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-gold" /> +{WHATSAPP_NUMBER}
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={14} className="text-gold" />
              <a className="hover:text-gold" href={waLink()} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={14} className="text-gold" /> Delivering across Pakistan
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 py-6 text-center text-xs text-neutral-600">
        © {year} {BRAND.name} ({BRAND.short}). All rights reserved.
      </div>
    </footer>
  )
}
