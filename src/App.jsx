import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { ProgressProvider } from './context/ProgressContext'
import { GuideProvider } from './context/GuideContext'
import { useGuide } from './context/guide'
import Home from './pages/Home'

// Secondary pages load on demand (keeps the first load light; the map data only loads on Learn & Work).
const Journey = lazy(() => import('./pages/Journey'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const LearnWork = lazy(() => import('./pages/LearnWork'))
const LifeCulture = lazy(() => import('./pages/LifeCulture'))
const Resources = lazy(() => import('./pages/Resources'))
const page = (el) => <Suspense fallback={<div className="min-h-[60vh]" />}>{el}</Suspense>

/** Pages outside the selected guide redirect to Home. */
function GuidePage({ path, children }) {
  const { hasPage } = useGuide()
  return hasPage(path) ? page(children) : <Navigate to="/" replace />
}

function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-2 text-3xl font-bold">Page not found</h1>
      <Link to="/" className="btn-primary mt-8">
        Back to Home
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <ProgressProvider>
      <GuideProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="journey" element={<GuidePage path="/journey"><Journey /></GuidePage>} />
            <Route path="onboarding" element={<GuidePage path="/onboarding"><Onboarding /></GuidePage>} />
            <Route path="learn" element={<GuidePage path="/learn"><LearnWork /></GuidePage>} />
            <Route path="life" element={<GuidePage path="/life"><LifeCulture /></GuidePage>} />
            <Route path="resources" element={<GuidePage path="/resources"><Resources /></GuidePage>} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </GuideProvider>
    </ProgressProvider>
  )
}
