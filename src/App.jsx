import { lazy, Suspense, useEffect } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { services } from './data.js'
import { Cursor, FloatingChat, Header, Loader, OfferPopup } from './components/Chrome.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import { toTop, useSmoothScroll } from './smooth.js'

/* everything but the home page is downloaded when it is first visited */
const Service = lazy(() => import('./pages/Service.jsx'))
const page = (name) => lazy(() => import('./pages/Pages.jsx').then((m) => ({ default: m[name] })))
const About = page('About')
const Blogs = page('Blogs')
const Contact = page('Contact')
const Legal = page('Legal')
const NotFound = page('NotFound')
const Portfolio = page('Portfolio')
const Pricing = page('Pricing')
const Services = page('Services')

export default function App() {
  const { pathname, hash } = useLocation()
  useSmoothScroll()
  const nav = useNavigationType()
  /* new pages open at the top; Back and Forward keep the browser's position */
  useEffect(() => {
    if (!hash && nav !== 'POP') toTop(true)
  }, [pathname, hash, nav])

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
      <a className="fixed left-3 -top-20 focus:top-3 z-200 bg-black text-white px-5 py-3 rounded-full" href="#main">Skip to main content</a>
      <Loader />
      <Cursor />
      <Header />
      <main id="main" key={pathname}>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/services" element={<Services />} />
          {services.map((s) => (
            <Route key={s.slug} path={`/${s.slug}`} element={<Service service={s} />} />
          ))}
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<Legal doc="privacy-policy" />} />
          <Route path="/terms-and-conditions" element={<Legal doc="terms-and-conditions" />} />
          <Route path="/consent" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </main>
      <Footer showForm={pathname !== '/contact'} />
      <FloatingChat />
      <OfferPopup />
      </MotionConfig>
    </LazyMotion>
  )
}
