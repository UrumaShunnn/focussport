import { useState } from 'react'
import { useAuth } from '../hooks/useAuth.jsx'

export default function AuthModal({ onClose }) {
  const { login, register } = useAuth()
  const [mode, setMode]     = useState('login')   // 'login' | 'register'
  const [email, setEmail]   = useState('')
  const [password, setPass] = useState('')
  const [error, setError]   = useState(null)
  const [loading, setLoad]  = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoad(true)
    try {
      mode === 'login' ? await login(email, password) : await register(email, password)
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setLoad(false)
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      {/* Card */}
      <div
        className="relative w-full max-w-sm rounded-2xl border border-white/[.08] p-8 flex flex-col gap-6"
        style={{ background: '#12121A' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-foreground transition-colors text-xl leading-none"
          aria-label="Fermer"
        >
          ×
        </button>

        {/* Title */}
        <h2 className="font-display text-3xl text-gradient tracking-wide">
          {mode === 'login' ? 'Connexion' : 'Créer un compte'}
        </h2>

        {/* Form */}
        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-body text-xs text-gray-500 tracking-widest uppercase">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full rounded-lg px-4 py-2.5 font-body text-sm text-foreground
                         bg-white/[.04] border border-white/[.08]
                         focus:outline-none focus:border-secondary/60
                         placeholder:text-gray-600 transition-colors"
              placeholder="toi@exemple.com"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="font-body text-xs text-gray-500 tracking-widest uppercase">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPass(e.target.value)}
              required
              minLength={8}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              className="w-full rounded-lg px-4 py-2.5 font-body text-sm text-foreground
                         bg-white/[.04] border border-white/[.08]
                         focus:outline-none focus:border-secondary/60
                         placeholder:text-gray-600 transition-colors"
              placeholder="8 caractères minimum"
            />
          </div>

          {error && (
            <p className="font-body text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-1 w-full rounded-lg py-2.5 font-body font-semibold text-sm text-white
                       bg-primary hover:bg-secondary disabled:opacity-50
                       transition-colors duration-200"
          >
            {loading ? '…' : mode === 'login' ? 'Se connecter' : 'Créer le compte'}
          </button>
        </form>

        {/* Toggle mode */}
        <p className="text-center font-body text-xs text-gray-500">
          {mode === 'login' ? 'Pas encore de compte ? ' : 'Déjà un compte ? '}
          <button
            onClick={() => { setMode(m => m === 'login' ? 'register' : 'login'); setError(null) }}
            className="text-secondary hover:text-accent underline transition-colors"
          >
            {mode === 'login' ? 'Créer un compte' : 'Se connecter'}
          </button>
        </p>
      </div>
    </div>
  )
}
