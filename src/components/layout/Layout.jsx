import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Eye } from 'lucide-react'
import Navbar from './Navbar'
import Footer from './Footer'
import ChatWidget from '../assistant/ChatWidget'
import { useProgress } from '../../context/progress'
import { formatLong } from '../../lib/dates'

/** Scroll to top on route change, or to the #hash target when present. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  const lastPath = useRef(null)
  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Pages load lazily — poll briefly until the target section exists.
      let tries = 0
      let t
      const attempt = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant', block: 'start' })
        else if (tries++ < 30) t = setTimeout(attempt, 50)
      }
      t = setTimeout(attempt, 30)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function PreviewBanner() {
  const { today } = useProgress()
  if (!today.isPreview) return null
  return (
    <div className="bg-esy-dark text-white/80">
      <div className="container-page flex items-center justify-center gap-2 py-1.5 text-xs">
        <Eye className="size-3.5 text-esy-green-accent" aria-hidden="true" />
        Previewing as <span className="font-semibold text-white">{formatLong(today.iso)}</span>
        <a href="?date=today" className="ml-2 underline decoration-white/30 underline-offset-2 hover:text-white">
          Use real date
        </a>
      </div>
    </div>
  )
}

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-lift"
      >
        Skip to content
      </a>
      <ScrollManager />
      <PreviewBanner />
      <Navbar />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
