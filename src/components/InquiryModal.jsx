import { useEffect, useRef, useState } from 'react'
import { Mail, MessageCircle, Send, X } from 'lucide-react'
import { BUSINESS_INFO, WHOLESALE_CATEGORIES } from '../data/businessData'

export default function InquiryModal({ category, onClose }) {
  const dialogRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState(
    category?.title || WHOLESALE_CATEGORIES[0].title
  )
  const [quantity, setQuantity] = useState('Bulk Carton / 50+ Units')
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (category) {
      setSelectedCategory(category.title)
    }
  }, [category])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (category && !dialog.open) {
      dialog.showModal()
    } else if (!category && dialog.open) {
      dialog.close()
    }
  }, [category])

  if (!category) return null

  const messageText = `Hello Winstar Traders, I would like a wholesale quote for:\n• Category: ${selectedCategory}\n• Estimated Quantity: ${quantity}${
    notes.trim() ? `\n• Notes: ${notes.trim()}` : ''
  }`

  const whatsappUrl = `${BUSINESS_INFO.whatsappHref}?text=${encodeURIComponent(messageText)}`
  const mailUrl = `${BUSINESS_INFO.emailHref}?subject=${encodeURIComponent(
    `Wholesale Inquiry: ${selectedCategory}`
  )}&body=${encodeURIComponent(messageText)}`

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl border border-white/15 bg-slate-900/95 p-0 text-slate-100 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="modal-surface p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
              Direct Wholesale Desk
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white">
              Request Bulk Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="inquiry-category"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Product Division
            </label>
            <select
              id="inquiry-category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
            >
              {WHOLESALE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.title}>
                  {cat.title} — {cat.subtitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="inquiry-qty"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Order Volume
            </label>
            <select
              id="inquiry-qty"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
            >
              <option>Sample / Trial Assortment (10–25 Units)</option>
              <option>Bulk Carton / 50+ Units</option>
              <option>Retail Store Stocking (100–500 Units)</option>
              <option>Institutional / Corporate Custom Order (500+)</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="inquiry-notes"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
            >
              Requirements (Optional)
            </label>
            <textarea
              id="inquiry-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="E.g. 3-fold umbrellas, school bags, or custom branding details..."
              className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
            />
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:brightness-110"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Send via WhatsApp</span>
          </a>

          <a
            href={mailUrl}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-sky-400/50 hover:bg-sky-500/15"
          >
            <Mail className="h-4 w-4" />
            <span>Send via Email</span>
            <Send className="h-3.5 w-3.5 opacity-75" />
          </a>
        </div>
      </div>
    </dialog>
  )
}
