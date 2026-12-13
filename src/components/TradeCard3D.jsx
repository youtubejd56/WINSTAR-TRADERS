import { useState } from 'react'
import { Check, Copy, Mail, MapPin, Phone, RefreshCw, Star } from 'lucide-react'
import logoDark from '../asset/winstar-logo-dark.png'
import { BUSINESS_INFO } from '../data/businessData'
import TiltCard3D from './TiltCard3D'

export default function TradeCard3D({ isMotionPaused = false }) {
  const [flipped, setFlipped] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyGstn = async (e) => {
    e.stopPropagation()
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.gstn)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard fallback omitted if blocked
    }
  }

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="mb-4 flex items-center justify-between text-xs text-slate-400">
        <span className="uppercase tracking-[0.18em] text-sky-400 font-semibold">
          Interactive 3D Trade Card
        </span>
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-white cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{flipped ? 'Show Brand Front' : 'Flip for Contact & GSTN'}</span>
        </button>
      </div>

      <TiltCard3D
        disabled={isMotionPaused}
        glowColor="rgba(14, 165, 233, 0.25)"
        className="rounded-3xl"
      >
        <div
          className="perspective-1600 relative h-[390px] sm:h-[340px] w-full cursor-pointer"
          onClick={() => setFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              setFlipped((f) => !f)
            }
          }}
          aria-label="Flip 3D Winstar Traders Business Card"
        >
          <div
            className={`preserve-3d relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              flipped ? 'rotate-y-180' : ''
            }`}
          >
            {/* FRONT FACE */}
            <div className="backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-white via-slate-50 to-slate-200 text-slate-900 shadow-[0_30px_80px_-20px_rgba(14,165,233,0.45)]">
              <div className="flex items-start justify-between p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-14 items-center justify-center rounded-xl bg-slate-900/5 p-2 ring-1 ring-slate-900/10">
                    <img
                      src={logoDark}
                      alt="Winstar Traders Logo"
                      width={668}
                      height={413}
                      loading="lazy"
                      className="h-full w-auto object-contain"
                    />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-amber-600">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                      <span>Winstar</span>
                    </div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-red-700 sm:text-3xl">
                      WINSTAR TRADERS
                    </h3>
                  </div>
                </div>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white">
                  Click to Flip
                </span>
              </div>

              <div className="px-6 sm:px-8">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                  Proprietor
                </p>
                <p className="font-display text-lg font-bold text-slate-800">
                  {BUSINESS_INFO.proprietor}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {BUSINESS_INFO.fullAddress}
                </p>
              </div>

              {/* Signature Cobalt Blue Footer Strip matching the physical card */}
              <div className="bg-gradient-to-r from-sky-700 via-blue-700 to-sky-600 px-6 py-3.5 text-center text-[11px] font-bold uppercase tracking-wider text-white sm:text-xs">
                Wholesalers &amp; Suppliers of Umbrellas, Bags, Gift Items, Stationary &amp; Mobile Accessories
              </div>
            </div>

            {/* BACK FACE */}
            <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-sky-400/30 bg-gradient-to-br from-slate-900 via-[#0a1329] to-slate-950 p-6 text-slate-100 shadow-[0_30px_80px_-20px_rgba(239,68,68,0.4)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400">
                    Registered Trade Credentials
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    {BUSINESS_INFO.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCopyGstn}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-sky-300 transition hover:bg-sky-500/20 cursor-pointer"
                >
                  <span>GSTN: {BUSINESS_INFO.gstn}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <a
                  href={BUSINESS_INFO.mobileHref}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-sky-400/40 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4 text-sky-400 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">Mobile</p>
                    <p className="font-semibold text-white">{BUSINESS_INFO.mobile}</p>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
                >
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-[10px] font-bold text-emerald-400">
                    W
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">WhatsApp</p>
                    <p className="font-semibold text-white">{BUSINESS_INFO.whatsapp}</p>
                  </div>
                </a>

                <a
                  href={BUSINESS_INFO.emailHref}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 transition hover:border-rose-400/40 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 text-rose-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">Email</p>
                    <p className="truncate font-semibold text-white">{BUSINESS_INFO.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                  <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">Location</p>
                    <p className="truncate font-semibold text-white">Kanakkary, Kottayam</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>PIN – 686632, Kerala</span>
                <span className="text-sky-400">Tap card to flip back</span>
              </div>
            </div>
          </div>
        </div>
      </TiltCard3D>
    </div>
  )
}
