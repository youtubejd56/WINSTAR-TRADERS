import { useCallback, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Gift,
  Mail,
  MapPin,
  MessageCircle,
  PenTool,
  Phone,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Umbrella,
} from 'lucide-react'
import logoLight from './asset/winstar-logo-light.png'
import AiSupport from './components/ai_support'
import Footer from './components/footer'
import HeroScene3D from './components/HeroScene3D'
import InquiryModal from './components/InquiryModal'
import Login from './components/login'
import LogoPreloader from './components/LogoPreloader'
import Navbar from './components/navbar'
import TiltCard3D from './components/TiltCard3D'
import TradeCard3D from './components/TradeCard3D'
import {
  BUSINESS_INFO,
  TRADE_PILLARS,
  WHOLESALE_CATEGORIES,
  WHOLESALE_FAQS,
} from './data/businessData'

const CATEGORY_ICONS = {
  umbrellas: Umbrella,
  bags: Briefcase,
  'gift-items': Gift,
  stationary: PenTool,
  'mobile-accessories': Smartphone,
}

const AUTH_STORAGE_KEY = 'winstar_auth_user'

export default function App() {
  const [showLoader, setShowLoader] = useState(true)
  const [loaderKey, setLoaderKey] = useState(0)
  const [isMotionPaused, setIsMotionPaused] = useState(false)
  const [activeInquiry, setActiveInquiry] = useState(null)
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [authUser, setAuthUser] = useState(() => {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  })

  const handleLoginSuccess = (user) => {
    setAuthUser(user)
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    } catch {
      // Ignore storage failures
    }
  }

  const handleLogout = () => {
    setAuthUser(null)
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY)
    } catch {
      // Ignore storage failures
    }
  }

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false)
  }, [])

  const handleReplayIntro = () => {
    setLoaderKey((k) => k + 1)
    setShowLoader(true)
  }

  // Fallback for browsers without CSS scroll-driven animation support
  useEffect(() => {
    if (
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const cards = document.querySelectorAll('.scroll-reveal-card')
    cards.forEach((el) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
      el.style.transition = 'opacity 0.55s ease-out, transform 0.55s ease-out'
    })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    cards.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [showLoader])

  return (
    <div
      data-motion-paused={isMotionPaused ? 'true' : 'false'}
      className="relative min-h-screen overflow-x-clip bg-[#040712] text-slate-100"
    >
      {/* Dynamic 3D Logo Opening Preloader */}
      {showLoader && <LogoPreloader key={loaderKey} onComplete={handleLoaderComplete} />}

      {/* Floating Glassmorphic Navbar with Login */}
      <Navbar
        authUser={authUser}
        onOpenLogin={() => setIsLoginOpen(true)}
        onLogout={handleLogout}
        isMotionPaused={isMotionPaused}
        onToggleMotion={() => setIsMotionPaused((p) => !p)}
        onReplayIntro={handleReplayIntro}
      />

      {/* MAIN LANDMARK FOR SEO & SCREEN READERS */}
      <main>
        {/* HERO SECTION: DEDICATED TOP 3D STAGE ON MOBILE + FULL-BLEED SPLIT ON DESKTOP */}
        <section
          id="home"
          aria-labelledby="hero-heading"
          className="relative flex min-h-svh flex-col justify-center overflow-hidden pt-20 pb-12 lg:flex-row lg:items-center lg:pt-32 lg:pb-16"
        >
          {/* Atmospheric Radial Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(14,165,233,0.22),transparent_48%),radial-gradient(circle_at_80%_55%,rgba(239,68,68,0.14),transparent_45%)] lg:bg-[radial-gradient(circle_at_20%_30%,rgba(14,165,233,0.18),transparent_48%),radial-gradient(circle_at_80%_55%,rgba(239,68,68,0.14),transparent_45%)]"
          />

          {/* Interactive Three.js 3D Stage (Dedicated top viewport on mobile, full backdrop on desktop) */}
          <div className="relative h-70 w-full shrink-0 sm:h-85 lg:absolute lg:inset-0 lg:h-full">
            <HeroScene3D isMotionPaused={isMotionPaused} />
            <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center lg:hidden">
              <span className="rounded-full border border-white/15 bg-slate-950/75 px-3.5 py-1 text-[11px] font-medium text-slate-300 backdrop-blur-md">
                Swipe / Drag 3D Logo • 360°
              </span>
            </div>
          </div>

          {/* Foreground Editorial Hero Content */}
          <div className="pointer-events-none relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
            <div className="pointer-events-auto lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300 backdrop-blur-md sm:px-4 sm:py-1.5 sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Kottayam &amp; Kerala Wholesale Partner</span>
              </div>

              <h1
                id="hero-heading"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                Winstar Traders.{' '}
                <span className="bg-linear-to-r from-sky-400 via-blue-400 to-rose-400 bg-clip-text text-transparent">
                  Bulk Wholesale
                </span>{' '}
                Power.
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:text-lg">
                Trusted wholesalers &amp; bulk suppliers of{' '}
                <span className="text-sky-300 font-medium">
                  Umbrellas, Bags, Gift Items, Stationary &amp; Mobile Accessories
                </span>{' '}
                from Kanakkary, Kottayam.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-1 min-[380px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-[0_14px_35px_-10px_rgba(14,165,233,0.65)] transition hover:scale-[1.02] hover:brightness-110 sm:px-6"
                >
                  <span>Explore 3D Catalog</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setActiveInquiry(WHOLESALE_CATEGORIES[0])}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-slate-900/75 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-rose-400/50 hover:bg-rose-500/15 cursor-pointer sm:px-6"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Request Bulk Quote</span>
                </button>
              </div>

              {/* Mobile & Desktop Quick Category Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {WHOLESALE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveInquiry(cat)}
                    className="rounded-full border border-white/10 bg-white/4 px-3 py-1 text-[11px] font-medium text-slate-300 transition hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white cursor-pointer"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              {/* Quick Verified Trade Badges */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-sky-400" />
                  GSTN: <strong className="font-mono text-slate-200">{BUSINESS_INFO.gstn}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-rose-400" />
                  Kottayam, Kerala – 686632
                </span>
              </div>
            </div>

            {/* Right Spacer + Interactive 3D Hint */}
            <div className="hidden lg:col-span-6 lg:flex lg:min-h-115 lg:items-end lg:justify-end">
              <div className="pointer-events-none rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-xs font-medium text-slate-300 backdrop-blur-md">
                Drag anywhere on the 3D Emblem to rotate in 360°
              </div>
            </div>
          </div>
        </section>

        {/* WHOLESALE PILLARS STRIP */}
        <section
          aria-labelledby="pillars-heading"
          className="relative z-10 border-y border-white/10 bg-slate-950/75 py-12 backdrop-blur-xl"
        >
          <h2 id="pillars-heading" className="sr-only">
            Why Wholesale Buyers Choose Winstar Traders
          </h2>
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
            {TRADE_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="scroll-reveal-card rounded-2xl border border-white/10 bg-white/3 p-5 transition hover:border-sky-400/30"
              >
                <p className="font-display text-3xl font-extrabold bg-linear-to-r from-sky-400 to-rose-400 bg-clip-text text-transparent">
                  {pillar.metric}
                </p>
                <h3 className="font-display mt-1 text-base font-bold text-white">{pillar.label}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3D INTERACTIVE WHOLESALE CATEGORIES */}
        <section id="catalog" className="relative z-10 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                3D Product Divisions
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                Five Core Wholesale Lines
              </h2>
              <p className="mt-4 text-sm text-slate-400 sm:text-base">
                Hover to tilt each 3D card and explore specifications, or click any division to send an
                instant wholesale order inquiry.
              </p>
            </div>

            <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {WHOLESALE_CATEGORIES.map((category, idx) => {
                const Icon = CATEGORY_ICONS[category.id] || Sparkles
                return (
                  <TiltCard3D
                    key={category.id}
                    disabled={isMotionPaused}
                    glowColor={category.glowColor}
                    onClick={() => setActiveInquiry(category)}
                    className={`scroll-reveal-card group flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/90 to-slate-950/95 p-7 shadow-2xl transition-colors ${category.borderHover}`}
                  >
                    <div className="preserve-3d space-y-5">
                      <div className="flex items-start justify-between">
                        <div
                          style={{ transform: 'translateZ(26px)' }}
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br ${category.accentFrom} ${category.accentTo} text-white shadow-lg`}
                        >
                          <Icon className="h-7 w-7" />
                        </div>
                        <span
                          className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${category.pillBg}`}
                        >
                          {category.badge}
                        </span>
                      </div>

                      <div style={{ transform: 'translateZ(18px)' }}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                          0{idx + 1} • {category.subtitle}
                        </p>
                        <h3 className="font-display mt-1 text-2xl font-bold text-white">
                          {category.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                          {category.description}
                        </p>
                      </div>

                      <ul className="space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                        {category.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-sky-300">
                      <span>Tap for Wholesale Quote</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </TiltCard3D>
                )
              })}

              {/* 6th Grid Card: Custom Bulk & Institutional Orders */}
              <TiltCard3D
                disabled={isMotionPaused}
                glowColor="rgba(239, 68, 68, 0.3)"
                onClick={() => setActiveInquiry(WHOLESALE_CATEGORIES[0])}
                className="scroll-reveal-card flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-dashed border-sky-400/35 bg-gradient-to-br from-sky-950/40 via-slate-900/80 to-rose-950/35 p-7 shadow-2xl"
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-1 text-[11px] font-semibold text-rose-300">
                    <Sparkles className="h-3 w-3" />
                    Custom B2B Orders
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Need Mixed Cartons or Corporate Branding?
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Combine umbrellas, bags, gift hampers, and stationary into one streamlined
                    wholesale dispatch tailored to your store or event budget.
                  </p>
                </div>

                <div className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white">
                  <span>Start Custom Order</span>
                  <ArrowUpRight className="h-4 w-4 text-sky-400" />
                </div>
              </TiltCard3D>
            </div>
          </div>
        </section>

        {/* INTERACTIVE 3D BUSINESS CARD & CREDENTIALS */}
        <section id="credentials" className="relative z-10 border-t border-white/10 bg-slate-950/65 py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <span className="inline-block rounded-full border border-rose-400/30 bg-rose-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-300">
                Verified Identity
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Direct From Proprietor{' '}
                <span className="text-sky-400">{BUSINESS_INFO.proprietor}</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                Explore our interactive 3D trade card modeled directly on Winstar Traders&apos; official
                credentials. Flip the card to copy our GST number or connect instantly on WhatsApp,
                mobile, or email.
              </p>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs leading-relaxed text-slate-300">
                <p className="font-semibold text-white">Showroom &amp; Dispatch Address</p>
                <p className="mt-1 text-slate-400">{BUSINESS_INFO.fullAddress}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <TradeCard3D isMotionPaused={isMotionPaused} />
            </div>
          </div>
        </section>

        {/* WHOLESALE FAQ SECTION (Matches FAQPage JSON-LD Schema) */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="relative z-10 border-t border-white/10 bg-slate-950/40 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <div className="text-center">
              <span className="inline-block rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-300">
                Buyer Information
              </span>
              <h2
                id="faq-heading"
                className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
              >
                Wholesale Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {WHOLESALE_FAQS.map((item) => (
                <details
                  key={item.question}
                  name="wholesale-faq"
                  className="group rounded-2xl border border-white/10 bg-slate-900/70 px-6 py-4 transition open:border-sky-400/40 open:bg-slate-900"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-white">
                    <span>{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-sky-400 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 border-t border-white/10 pt-3 text-sm leading-relaxed text-slate-300">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT & DIRECT CONNECT HUB */}
        <section id="contact" className="relative z-10 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900/95 via-[#091228] to-slate-950 p-8 shadow-2xl sm:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                    Partner With Winstar Traders
                  </p>
                  <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                    Ready to Stock Your Store?
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Reach out directly for updated wholesale rate lists, seasonal umbrella and bag
                    arrivals, corporate gift quotes, and bulk institutional orders.
                  </p>

                  <div className="grid gap-3 pt-3 sm:grid-cols-3">
                    <a
                      href={BUSINESS_INFO.mobileHref}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-sky-400/40 hover:bg-sky-500/10"
                    >
                      <Phone className="h-5 w-5 text-sky-400 shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Call</p>
                        <p className="text-sm font-bold text-white">{BUSINESS_INFO.mobile}</p>
                      </div>
                    </a>

                    <a
                      href={BUSINESS_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
                    >
                      <MessageCircle className="h-5 w-5 text-emerald-400 shrink-0" />
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">WhatsApp</p>
                        <p className="text-sm font-bold text-white">{BUSINESS_INFO.whatsapp}</p>
                      </div>
                    </a>

                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-rose-400/40 hover:bg-rose-500/10"
                    >
                      <Mail className="h-5 w-5 text-rose-400 shrink-0" />
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-wider text-slate-400">Email</p>
                        <p className="truncate text-sm font-bold text-white">{BUSINESS_INFO.email}</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/30 p-6 lg:col-span-5">
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                    <img
                      src={logoLight}
                      alt="Winstar Traders Emblem"
                      width={668}
                      height={413}
                      loading="lazy"
                      className="h-9 w-auto object-contain"
                    />
                    <div>
                      <p className="font-display font-bold text-white">{BUSINESS_INFO.name}</p>
                      <p className="text-xs text-slate-400">GSTN: {BUSINESS_INFO.gstn}</p>
                    </div>
                  </div>
                  <div className="mt-4 space-y-1.5 text-sm text-slate-300">
                    {BUSINESS_INFO.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveInquiry(WHOLESALE_CATEGORIES[0])}
                    className="mt-5 w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white transition hover:brightness-110 cursor-pointer"
                  >
                    Open Wholesale Inquiry Form
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <Footer
        onSelectCategory={(category) => setActiveInquiry(category)}
        onReplayIntro={handleReplayIntro}
        isMotionPaused={isMotionPaused}
        onToggleMotion={() => setIsMotionPaused((p) => !p)}
      />

      {/* Mobile Floating Quick-Action Dock */}
      <div className="fixed inset-x-3 bottom-3 z-30 md:hidden">
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-slate-950/90 p-2 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl">
          <a
            href={BUSINESS_INFO.mobileHref}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white/5 py-2.5 text-xs font-semibold text-slate-100 transition active:scale-95"
          >
            <Phone className="h-3.5 w-3.5 text-sky-400" />
            <span>Call</span>
          </a>
          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/20 py-2.5 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30 transition active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setActiveInquiry(WHOLESALE_CATEGORIES[0])}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-2.5 text-xs font-bold text-white shadow-md shadow-sky-500/25 transition active:scale-95 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Quote</span>
          </button>
        </div>
      </div>

      {/* Interactive Wholesale Inquiry Modal */}
      <InquiryModal category={activeInquiry} onClose={() => setActiveInquiry(null)} />

      {/* Buyer Login / Trade Account Modal */}
      <Login
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* AI Wholesale Support Chat Assistant */}
      <AiSupport />
    </div>
  )
}
