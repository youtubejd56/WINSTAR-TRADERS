import { useEffect, useRef, useState } from 'react'
import { GoogleGenAI } from '@google/genai'
import {
  Bot,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { BUSINESS_INFO, WHOLESALE_CATEGORIES } from '../data/businessData'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL_ID = 'gemini-4-hydrogen'

const SYSTEM_INSTRUCTION = `You are the official AI Wholesale Support Assistant for ${BUSINESS_INFO.name}.
Always answer politely, concisely, and helpfully for retail shop owners, schools, corporates, and bulk buyers.

Verified Business Facts:
- Business Name: ${BUSINESS_INFO.name}
- Proprietor: ${BUSINESS_INFO.proprietor}
- Address: ${BUSINESS_INFO.fullAddress}
- Mobile: ${BUSINESS_INFO.mobile}
- WhatsApp: ${BUSINESS_INFO.whatsapp}
- Email: ${BUSINESS_INFO.email}
- GSTN: ${BUSINESS_INFO.gstn}
- Wholesale Categories:
${WHOLESALE_CATEGORIES.map((c) => `  • ${c.title} (${c.subtitle}): ${c.description}`).join('\n')}

Rules:
- Never invent exact rupee prices, stock counts, or delivery dates. Tell buyers that live bulk rate cards and stock availability are shared immediately on WhatsApp (${BUSINESS_INFO.whatsapp}) or Call (${BUSINESS_INFO.mobile}).
- Keep replies concise (2–4 sentences or short bullet points).`

const QUICK_PROMPTS = [
  'What wholesale products do you supply?',
  'Do you provide GST billing?',
  'Where is your showroom located?',
  'How can I get bulk umbrella rates?',
]

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: `Hello! I'm the ${BUSINESS_INFO.name} AI Assistant. Ask me about our wholesale Umbrellas, Bags, Gift Items, Stationary, Mobile Accessories, GST billing, or bulk ordering.`,
}

export default function AiSupport() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([INITIAL_MESSAGE])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [lastInteractionId, setLastInteractionId] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')

  const endRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80)
    }
  }, [isOpen])

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE])
    setLastInteractionId(null)
    setErrorMsg('')
  }

  const sendMessage = async (promptText) => {
    const trimmed = promptText.trim()
    if (!trimmed || isLoading) return

    setErrorMsg('')
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setIsLoading(true)

    try {
      if (!API_KEY) {
        throw new Error('Missing VITE_GEMINI_API_KEY in environment configuration.')
      }

      const ai = new GoogleGenAI({ apiKey: API_KEY })
      const interaction = await ai.interactions.create({
        model: MODEL_ID,
        input: trimmed,
        system_instruction: SYSTEM_INSTRUCTION,
        ...(lastInteractionId ? { previous_interaction_id: lastInteractionId } : {}),
      })

      const replyText =
        interaction.output_text?.trim() ||
        `Thanks for reaching out! Please contact us on WhatsApp (${BUSINESS_INFO.whatsapp}) or call ${BUSINESS_INFO.mobile} for live wholesale pricing.`

      if (interaction.id) {
        setLastInteractionId(interaction.id)
      }

      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: replyText },
      ])
    } catch (err) {
      const detail = err?.message || 'Unable to connect to AI support right now.'
      setErrorMsg(detail)
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          isError: true,
          text: `I couldn't reach the AI service right now. You can chat directly with our wholesale desk on WhatsApp (${BUSINESS_INFO.whatsapp}) or call ${BUSINESS_INFO.mobile}.`,
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6">
      {/* Chat Panel */}
      {isOpen && (
        <section
          aria-label="Winstar Traders AI Wholesale Support"
          className="modal-surface mb-3 flex h-[min(520px,72vh)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-950/95 shadow-[0_24px_70px_rgba(0,0,0,0.75)] backdrop-blur-xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-sky-950/80 via-slate-900 to-rose-950/50 px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/30">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-sm font-bold text-white">
                  Winstar AI Support
                </h2>
                <p className="flex items-center gap-1.5 text-[11px] text-sky-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>Wholesale Assistant</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label="Reset conversation"
                title="New chat"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI support"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
                      : msg.isError
                        ? 'rounded-bl-sm border border-rose-500/35 bg-rose-500/10 text-rose-200'
                        : 'rounded-bl-sm border border-white/10 bg-white/[0.06] text-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06] px-3.5 py-2.5 text-xs text-slate-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
                  <span>Thinking...</span>
                </div>
              </div>
            )}

            {/* Quick Starter Chips on fresh conversation */}
            {messages.length === 1 && !isLoading && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 text-[11px] font-medium text-sky-200 transition hover:border-sky-400/50 hover:bg-sky-500/20 cursor-pointer text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {errorMsg && (
              <div className="pt-1">
                <a
                  href={BUSINESS_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/35 transition hover:bg-emerald-500/30"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp Instead</span>
                </a>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/10 bg-slate-900/80 p-3"
          >
            <label htmlFor="ai-support-input" className="sr-only">
              Ask Winstar AI Support
            </label>
            <input
              ref={inputRef}
              id="ai-support-input"
              name="prompt"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about umbrellas, bags, GST..."
              enterKeyHint="send"
              className="min-h-11 flex-1 rounded-xl border border-white/15 bg-slate-950 px-3.5 text-base text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow transition hover:brightness-110 disabled:opacity-45 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating Toggle Pill */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((o) => !o)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close AI Wholesale Support' : 'Open AI Wholesale Support'}
          className="group inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-4 py-3 text-xs font-bold text-white shadow-[0_12px_35px_rgba(14,165,233,0.45)] transition hover:scale-105 cursor-pointer"
        >
          {isOpen ? (
            <>
              <X className="h-4 w-4" />
              <span>Close AI</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>AI Support</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
