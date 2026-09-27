import { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { ProgressProvider } from './context/ProgressContext'
import Home from './pages/Home'

// Secondary pages load on demand (keeps the first load light; the map data only loads on Learn & Work).
const Journey = lazy(() => import('./pages/Journey'))
const Onboarding = lazy(() => import('./pages/Onboarding'))
const LearnWork = lazy(() => import('./pages/LearnWork'))
const LifeCulture = lazy(() => import('./pages/LifeCulture'))
const Resources = lazy(() => import('./pages/Resources'))
const page = (el) => <Suspense fallback={<div className="min-h-[60vh]" />}>{el}</Suspense>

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
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="journey" element={page(<Journey />)} />
            <Route path="onboarding" element={page(<Onboarding />)} />
            <Route path="learn" element={page(<LearnWork />)} />
            <Route path="life" element={page(<LifeCulture />)} />
            <Route path="resources" element={page(<Resources />)} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ProgressProvider>
  )
}
