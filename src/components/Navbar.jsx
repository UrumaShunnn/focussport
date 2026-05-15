import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites.jsx'
import { useAuth }      from '../hooks/useAuth.jsx'
import AuthModal        from './AuthModal.jsx'

function HeartIcon({ className = 'w-4 h-4' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.162-.682 22.045 22.045 0 01-2.582-2.046C4.571 12.852 3 10.824 3 8.5a5.5 5.5 0 0111 0c0 2.324-1.572 4.352-2.885 5.674a22.048 22.048 0 01-2.582 2.046 20.751 20.751 0 01-1.162.682l-.019.01-.005.003h-.002a.739.739 0 01-.69 0l-.002-.001z" />
    </svg>
  )
}

function UserIcon({ className = 'w-4 h-4' }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
    </svg>
  )
}

function FavBadge({ count }) {
  if (!count) return null
  return (
    <span className="min-w-[18px] h-[18px] px-1 bg-primary rounded-full
                     text-[10px] font-bold text-white flex items-center justify-center leading-none">
      {count}
    </span>
  )
}

export default function Navbar({ onFocusMode }) {
  const [open, setOpen]      = useState(false)
  const [showAuth, setAuth]  = useState(false)
  const { favorites }        = useFavorites()
  const { user, isAuth, logout } = useAuth()
  const { pathname }         = useLocation()
  const count                = favorites.length

  const close  = () => setOpen(false)
  const isHome = pathname === '/'
  const isFavs = pathname === '/favoris'

  return (
    <>
      {/* ── Top bar ────────────────────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14
                         bg-background/88 backdrop-blur-md
                         border-b border-white/[.06]">
        <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={close}
            className="font-display text-2xl tracking-widest text-gradient
                       hover:opacity-90 transition-opacity"
          >
            FocusSport
          </Link>

          {/* ── Desktop nav (md+) ─────────────────────────────────────────── */}
          <nav className="hidden md:flex items-center gap-5">
            <Link
              to="/"
              className={`font-body text-sm font-medium transition-colors duration-200
                ${isHome ? 'text-foreground' : 'text-gray-500 hover:text-foreground'}`}
            >
              Accueil
            </Link>

            <Link
              to="/favoris"
              className={`flex items-center gap-1.5 font-body text-sm font-medium
                          transition-colors duration-200
                ${isFavs ? 'text-accent' : 'text-gray-500 hover:text-foreground'}`}
            >
              <HeartIcon />
              <span>Favoris</span>
              <FavBadge count={count} />
            </Link>

            {/* Focus Mode */}
            <button
              onClick={onFocusMode}
              className="font-display text-sm tracking-[0.18em] uppercase
                         border border-primary/40 text-primary/80
                         hover:text-white hover:bg-primary hover:border-primary
                         rounded-lg px-3 py-1.5 transition-all duration-200
                         hover:shadow-[0_0_14px_rgba(123,47,190,0.5)]"
            >
              ⚡ Focus
            </button>

            {/* Auth */}
            {isAuth ? (
              <div className="flex items-center gap-3">
                <span className="font-body text-xs text-gray-500 max-w-[120px] truncate">
                  {user?.email}
                </span>
                <button
                  onClick={logout}
                  className="font-body text-xs text-gray-500 hover:text-foreground
                             border border-white/10 rounded-lg px-3 py-1.5
                             transition-colors duration-200"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <button
                onClick={() => setAuth(true)}
                className="flex items-center gap-1.5 font-body text-sm font-medium
                           text-secondary hover:text-accent transition-colors duration-200"
              >
                <UserIcon />
                Connexion
              </button>
            )}
          </nav>

          {/* ── Mobile right side ─────────────────────────────────────────── */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Heart shortcut */}
            {count > 0 && (
              <Link
                to="/favoris"
                onClick={close}
                aria-label={`Mes favoris (${count})`}
                className="relative text-secondary"
              >
                <HeartIcon className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-0.5
                                 bg-primary rounded-full text-[9px] font-bold text-white
                                 flex items-center justify-center leading-none">
                  {count}
                </span>
              </Link>
            )}

            {/* Hamburger */}
            <button
              onClick={() => setOpen(o => !o)}
              aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={open}
              className="relative w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
            >
              <span className={`block w-5 h-0.5 bg-foreground/80 rounded-full
                               transition-all duration-200 origin-center
                               ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-0.5 bg-foreground/80 rounded-full
                               transition-all duration-200
                               ${open ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-foreground/80 rounded-full
                               transition-all duration-200 origin-center
                               ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile dropdown ───────────────────────────────────────────────── */}
      {open && (
        <>
          <div className="fixed inset-0 z-30 md:hidden" onClick={close} aria-hidden />

          <div
            className="fixed top-14 left-0 right-0 z-40 md:hidden
                       bg-background/98 backdrop-blur-xl
                       border-b border-white/[.06]
                       px-6 py-5 flex flex-col gap-1"
            style={{ animation: 'fade-in-up 0.18s ease-out both' }}
          >
            <Link
              to="/"
              onClick={close}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl
                          font-body text-base font-medium transition-colors duration-150
                          ${isHome
                            ? 'text-foreground bg-white/5'
                            : 'text-gray-400 hover:text-foreground hover:bg-white/5'}`}
            >
              <span className="text-lg">🏠</span>
              Accueil
            </Link>

            <Link
              to="/favoris"
              onClick={close}
              className={`flex items-center gap-3 px-3 py-3 rounded-xl
                          font-body text-base font-medium transition-colors duration-150
                          ${isFavs
                            ? 'text-accent bg-secondary/5'
                            : 'text-gray-400 hover:text-foreground hover:bg-white/5'}`}
            >
              <HeartIcon className="w-5 h-5" />
              <span>Mes favoris</span>
              <FavBadge count={count} />
            </Link>

            {/* Focus Mode (mobile) */}
            <button
              onClick={() => { onFocusMode(); close() }}
              className="flex items-center gap-3 px-3 py-3 rounded-xl
                         font-body text-base font-medium text-primary
                         hover:text-accent hover:bg-primary/5 transition-colors duration-150"
            >
              <span className="text-lg">⚡</span>
              Mode Focus
            </button>

            {isAuth ? (
              <>
                <div className="px-3 py-2 font-body text-xs text-gray-600 truncate">
                  {user?.email}
                </div>
                <button
                  onClick={() => { logout(); close() }}
                  className="flex items-center gap-3 px-3 py-3 rounded-xl
                             font-body text-base font-medium text-gray-400
                             hover:text-foreground hover:bg-white/5 transition-colors duration-150"
                >
                  <UserIcon className="w-5 h-5" />
                  Déconnexion
                </button>
              </>
            ) : (
              <button
                onClick={() => { setAuth(true); close() }}
                className="flex items-center gap-3 px-3 py-3 rounded-xl
                           font-body text-base font-medium text-secondary
                           hover:text-accent hover:bg-secondary/5 transition-colors duration-150"
              >
                <UserIcon className="w-5 h-5" />
                Connexion
              </button>
            )}
          </div>
        </>
      )}

      {/* ── Auth modal ────────────────────────────────────────────────────── */}
      {showAuth && <AuthModal onClose={() => setAuth(false)} />}
    </>
  )
}
