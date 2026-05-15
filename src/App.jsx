import { lazy, Suspense, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { FavoritesProvider } from './hooks/useFavorites.jsx'
import { AuthProvider } from './hooks/useAuth.jsx'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ErrorBoundary from './components/ErrorBoundary'
import FocusMode from './components/FocusMode'

/* FavoritesPage is only needed when the user navigates there — lazy load it */
const FavoritesPage = lazy(() => import('./pages/FavoritesPage'))

function PageLoader() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <span
        className="font-display text-4xl text-primary/25 tracking-widest"
        style={{ animation: 'fade-in-up 0.4s ease-out both' }}
      >
        FOCUSSPORT
      </span>
    </div>
  )
}

export default function App() {
  const [focusMode, setFocusMode] = useState(false)

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <FavoritesProvider>
            <Navbar onFocusMode={() => setFocusMode(true)} />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/favoris"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <FavoritesPage />
                  </Suspense>
                }
              />
            </Routes>
            {focusMode && <FocusMode onClose={() => setFocusMode(false)} />}
          </FavoritesProvider>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
