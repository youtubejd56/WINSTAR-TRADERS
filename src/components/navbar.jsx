import { useState } from 'react'
import {
  LogIn,
  LogOut,
  Menu,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  User,
  X,
} from 'lucide-react'
import logoLight from '../asset/winstar-logo-light.png'
import { BUSINESS_INFO } from '../data/businessData'

export default function Navbar({
  authUser,
  onOpenLogin,
  onLogout,
  isMotionPaused,
  onToggleMotion,
  onReplayIntro,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
      >
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-10 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-1.5">
            <img
              src={logoLight}
              alt="Winstar Traders Logo"
              width={668}
              height={413}
              fetchPriority="high"
              className="h-full w-auto object-contain"
            />
          </div>
          <div>
            <span className="font-display block text-base font-bold tracking-wider text-white sm:text-lg">
              WINSTAR TRADERS
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-sky-400">
              Kanakkary • Kottayam
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#home" className="transition hover:text-white">
            Home
          </a>
          <a href="#catalog" className="transition hover:text-white">
            Catalog
          </a>
          <a href="#credentials" className="transition hover:text-white">
            3D Card
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>

        {/* Desktop Actions: Login / Account + WhatsApp Order */}
        <div className="hidden items-center gap-2.5 md:flex">
          {authUser ? (
            <div className="flex items-center gap-2 rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-1.5">
              <User className="h-3.5 w-3.5 text-sky-300" />
              <span className="max-w-[120px] truncate text-xs font-semibold text-white">
                {authUser.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                aria-label="Sign out"
                title="Sign out"
                className="rounded-lg p-1 text-slate-300 transition hover:bg-white/10 hover:text-rose-300 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-sky-400/50 hover:bg-sky-500/15 hover:text-white cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5 text-sky-400" />
              <span>Login</span>
            </button>
          )}

          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Order</span>
          </a>
        </div>

        {/* Mobile Actions: Quick Login / Account + WhatsApp + Menu */}
        <div className="flex items-center gap-2 md:hidden">
          {authUser ? (
            <button
              type="button"
              onClick={onLogout}
              aria-label={`Signed in as ${authUser.name}. Tap to sign out`}
              title="Sign out"
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-2.5 py-2 text-xs font-semibold text-sky-200 cursor-pointer"
            >
              <User className="h-4 w-4" />
              <span className="max-w-[70px] truncate">{authUser.name}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              aria-label="Open login"
              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold text-slate-200 cursor-pointer"
            >
              <LogIn className="h-4 w-4 text-sky-400" />
              <span>Login</span>
            </button>
          )}

          <a
            href={BUSINESS_INFO.whatsappHref}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500/20 p-2 text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30"
          >
            <MessageCircle className="h-5 w-5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-200 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              Home
            </a>
            <a
              href="#catalog"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              Wholesale Catalog
            </a>
            <a
              href="#credentials"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              Interactive 3D Card
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              Wholesale FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-slate-200 hover:bg-white/5"
            >
              Contact &amp; Location
            </a>

            <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
              {authUser ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onLogout()
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out ({authUser.name})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    onOpenLogin()
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-200 cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Buyer Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
