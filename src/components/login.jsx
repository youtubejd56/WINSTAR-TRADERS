import { useEffect, useRef, useState } from 'react'
import { Eye, EyeOff, Lock, LogIn, Mail, ShieldCheck, User, UserPlus, X } from 'lucide-react'
import logoLight from '../asset/winstar-logo-light.png'

const USERS_KEY = 'winstar_registered_users'

export default function Login({ isOpen, onClose, onLoginSuccess }) {
  const dialogRef = useRef(null)
  const emailRef = useRef(null)
  const nameRef = useRef(null)
  const passwordRef = useRef(null)

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      setError('')
      setFieldErrors({})
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  if (!isOpen) return null

  const switchMode = (nextMode) => {
    setMode(nextMode)
    setError('')
    setFieldErrors({})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = {}

    const trimmedEmail = email.trim().toLowerCase()
    const trimmedName = name.trim()

    if (mode === 'register' && trimmedName.length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).'
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      setError('Please fix the highlighted fields.')
      if (nextErrors.name) nameRef.current?.focus()
      else if (nextErrors.email) emailRef.current?.focus()
      else if (nextErrors.password) passwordRef.current?.focus()
      return
    }

    let savedUsers = []
    try {
      savedUsers = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    } catch {
      savedUsers = []
    }

    if (mode === 'register') {
      const existing = savedUsers.find((u) => u.email === trimmedEmail)
      if (existing) {
        setFieldErrors({ email: 'An account with this email already exists.' })
        setError('This email is already registered. Please sign in instead.')
        emailRef.current?.focus()
        return
      }

      const newUser = {
        name: trimmedName,
        businessName: businessName.trim() || 'Wholesale Buyer',
        email: trimmedEmail,
        password,
      }
      localStorage.setItem(USERS_KEY, JSON.stringify([...savedUsers, newUser]))

      const sessionUser = {
        name: newUser.name,
        businessName: newUser.businessName,
        email: newUser.email,
      }
      onLoginSuccess?.(sessionUser)
      onClose?.()
      return
    }

    // Sign-in flow (matches registered local user or creates quick preview session if none registered yet)
    const matched = savedUsers.find((u) => u.email === trimmedEmail)
    if (matched) {
      if (matched.password !== password) {
        setFieldErrors({ password: 'Incorrect password for this account.' })
        setError('Invalid email or password.')
        passwordRef.current?.focus()
        return
      }
      onLoginSuccess?.({
        name: matched.name,
        businessName: matched.businessName,
        email: matched.email,
      })
      onClose?.()
      return
    }

    // Friendly preview sign-in when no prior registration exists
    const fallbackName = trimmedEmail.split('@')[0]
    onLoginSuccess?.({
      name: fallbackName.charAt(0).toUpperCase() + fallbackName.slice(1),
      businessName: 'Trade Partner',
      email: trimmedEmail,
    })
    onClose?.()
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose?.()
      }}
      aria-labelledby="login-modal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/15 bg-slate-900/95 p-0 text-slate-100 shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="modal-surface p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/5 p-1.5">
              <img
                src={logoLight}
                alt="Winstar Traders Logo"
                width={668}
                height={413}
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400">
                Trade Portal
              </p>
              <h2 id="login-modal-title" className="font-display text-xl font-bold text-white sm:text-2xl">
                {mode === 'login' ? 'Buyer Sign In' : 'Create Trade Account'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close login dialog"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="mt-5 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-slate-950/80 p-1">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
              mode === 'login'
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" />
            <span>Sign In</span>
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
              mode === 'register'
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" />
            <span>Register</span>
          </button>
        </div>

        {/* Form */}
        <form method="POST" onSubmit={handleSubmit} noValidate aria-labelledby="login-modal-title" className="mt-5 space-y-4">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300"
            >
              {error}
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Full Name <span aria-hidden="true" className="text-rose-400">*</span>
                </label>
                <div className="relative">
                  <User aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    ref={nameRef}
                    id="auth-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'auth-name-err' : undefined}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value)
                      setFieldErrors((prev) => ({ ...prev, name: '' }))
                    }}
                    placeholder="Your name"
                    className="min-h-12 w-full rounded-xl border border-white/15 bg-slate-950/90 pl-10 pr-4 text-base text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                  />
                </div>
                {fieldErrors.name && (
                  <p id="auth-name-err" className="mt-1 text-xs text-rose-400">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="auth-business" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Shop / Business Name
                </label>
                <input
                  id="auth-business"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  enterKeyHint="next"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Optional store or firm name"
                  className="min-h-12 w-full rounded-xl border border-white/15 bg-slate-950/90 px-4 text-base text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
                />
              </div>
            </>
          )}

          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Email Address <span aria-hidden="true" className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <Mail aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                ref={emailRef}
                id="auth-email"
                name="email"
                type="email"
                required
                autoComplete={mode === 'login' ? 'username' : 'email'}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'auth-email-err' : undefined}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setFieldErrors((prev) => ({ ...prev, email: '' }))
                }}
                placeholder="buyer@example.com"
                className="min-h-12 w-full rounded-xl border border-white/15 bg-slate-950/90 pl-10 pr-4 text-base text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
              />
            </div>
            {fieldErrors.email && (
              <p id="auth-email-err" className="mt-1 text-xs text-rose-400">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
              Password <span aria-hidden="true" className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <Lock aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                ref={passwordRef}
                id="auth-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                enterKeyHint="done"
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby="auth-password-help"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setFieldErrors((prev) => ({ ...prev, password: '' }))
                }}
                placeholder="At least 6 characters"
                className="min-h-12 w-full rounded-xl border border-white/15 bg-slate-950/90 pl-10 pr-12 text-base text-white placeholder:text-slate-500 outline-none focus:border-sky-400"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p id="auth-password-help" className={`mt-1 text-xs ${fieldErrors.password ? 'text-rose-400' : 'text-slate-400'}`}>
              {fieldErrors.password || 'Minimum 6 characters.'}
            </p>
          </div>

          <button
            type="submit"
            className="min-h-12 w-full rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:brightness-110 cursor-pointer"
          >
            {mode === 'login' ? 'Sign In to Trade Portal' : 'Create Wholesale Account'}
          </button>

          <p className="flex items-center justify-center gap-1.5 pt-1 text-center text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-sky-400 shrink-0" />
            <span>Winstar Traders Wholesale Buyer Session</span>
          </p>
        </form>
      </div>
    </dialog>
  )
}
