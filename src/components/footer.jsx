import {
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'
import logoLight from '../asset/winstar-logo-light.png'
import { BUSINESS_INFO, WHOLESALE_CATEGORIES } from '../data/businessData'

export default function Footer({
  onSelectCategory,
  onReplayIntro,
  isMotionPaused,
  onToggleMotion,
}) {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-slate-950/95 pt-14 pb-24 text-sm text-slate-400 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Verified Credentials */}
          <div className="space-y-4 lg:col-span-4">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-14 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-1.5">
                <img
                  src={logoLight}
                  alt="Winstar Traders Logo"
                  width={668}
                  height={413}
                  loading="lazy"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-display block text-lg font-bold tracking-wider text-white">
                  WINSTAR TRADERS
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-400">
                  Wholesalers &amp; Bulk Suppliers
                </span>
              </div>
            </a>

            <p className="max-w-sm text-xs leading-relaxed text-slate-400">
              Supplying quality Umbrellas, Bags, Gift Items, Stationary, and Mobile Accessories
              for retail stores, schools, and corporate buyers across Kottayam and Kerala.
            </p>

            <div className="inline-flex items-center gap-2 rounded-xl border border-sky-400/25 bg-sky-500/10 px-3 py-1.5 text-xs text-sky-300">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>
                GSTN: <strong className="font-mono text-white">{BUSINESS_INFO.gstn}</strong>
              </span>
            </div>
          </div>

          {/* Wholesale Divisions */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
              Wholesale Lines
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              {WHOLESALE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory?.(category)}
                    className="text-left text-slate-400 transition hover:text-sky-300 cursor-pointer"
                  >
                    {category.title} — {category.subtitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation & Controls */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <a href="#home" className="transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#catalog" className="transition hover:text-white">
                  3D Product Catalog
                </a>
              </li>
              <li>
                <a href="#credentials" className="transition hover:text-white">
                  3D Business Card
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-white">
                  Wholesale FAQ
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact &amp; Address
                </a>
              </li>
            </ul>
          </div>

          {/* Showroom & Direct Contact */}
          <div className="space-y-3 lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-white">
              Showroom &amp; Desk
            </h2>
            <div className="flex items-start gap-2.5 text-xs leading-relaxed">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <p>
                {BUSINESS_INFO.addressLines.join(', ')}
              </p>
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={BUSINESS_INFO.mobileHref}
                  className="inline-flex items-center gap-2 transition hover:text-sky-300"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-400" />
                  <span>Mobile: {BUSINESS_INFO.mobile}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-emerald-300"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                  <span>WhatsApp: {BUSINESS_INFO.whatsapp}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2 transition hover:text-rose-300"
                >
                  <Mail className="h-3.5 w-3.5 text-rose-400" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Experience Controls Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()}{' '}
            <strong className="text-slate-200">{BUSINESS_INFO.name}</strong> • Proprietor:{' '}
            {BUSINESS_INFO.proprietor}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href="https://vinayak-portfolio-f8ox.onrender.com"><p className='hover:text-amber-200'>Deveploer by: Vinayak nv</p></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
