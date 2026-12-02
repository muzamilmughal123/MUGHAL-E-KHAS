import { useEffect, useState } from 'react'
import { Menu, MessageCircle, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../theme'
import { BRAND, waLink } from '../config'
import Logo from './Logo'

const LINKS = [
  { label: '3D Showcase', href: '#showcase' },
  { label: 'Event Customizer', href: '#customizer' },
  { label: 'Signature Packs', href: '#signature' },
  { label: 'Bulk & B2B', href: '#b2b' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-gold/15 bg-obsidian/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#showcase" className="flex items-center gap-3">
          <Logo className="h-11 w-11 rounded-full border border-gold/50 shadow-[0_0_20px_rgba(212,175,55,0.25)]" />
          <span className="leading-tight">
            <span className="block font-royal text-sm font-bold tracking-wider text-white sm:text-base">
              {BRAND.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.3em] text-gold/80">Est. Royal Taste</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative text-sm font-medium text-neutral-300 transition hover:text-gold"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
            className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-gold/40 text-gold transition hover:border-gold hover:bg-gold/10"
          >
            <Sun size={18} className={`absolute transition-all duration-500 ${theme === 'light' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
            <Moon size={18} className={`absolute transition-all duration-500 ${theme === 'light' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
          </button>
          <a
            href={waLink(`Assalam-o-Alaikum ${BRAND.short}! I'd like to place an order.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-outline hidden text-sm sm:inline-flex"
          >
            <MessageCircle size={16} /> Order on WhatsApp
          </a>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="rounded-full border border-gold/30 p-2 text-gold lg:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-gold/15 bg-obsidian/95 px-5 pb-6 pt-2 backdrop-blur-xl lg:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-white/5 py-3 text-neutral-300 hover:text-gold"
            >
              {l.label}
            </a>
          ))}
          <a
            href={waLink(`Assalam-o-Alaikum ${BRAND.short}! I'd like to place an order.`)}
            target="_blank"
            rel="noreferrer"
            className="btn-outline mt-4 w-full text-sm"
          >
            <MessageCircle size={16} /> Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
