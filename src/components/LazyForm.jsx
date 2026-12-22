import { lazy, Suspense } from 'react'

/* Form code (React Hook Form + Zod) loads separately so pages show sooner */
const ContactForm = lazy(() => import('./ContactForm.jsx'))

export default function LazyForm({ height = 'min-h-200', ...props }) {
  return <Suspense fallback={<div className={height} aria-busy="true" />}><ContactForm {...props} /></Suspense>
}
