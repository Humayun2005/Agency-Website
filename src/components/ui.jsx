import { useEffect, useRef } from 'react'
import { animate, useInView } from 'motion/react'
import { div, h1, h2, i as MI, li } from 'motion/react-m'
import { Link } from 'react-router-dom'
import { clamp, reducedMotion, useScrollFrame } from '../hooks.js'

/* Turns *starred* words green */
export const Hi = ({ children }) => children.split('*').map((t, i) => (i % 2 ? <span key={i} className="text-accent">{t}</span> : t))
export const Eyebrow = ({ children }) => (children ? <p className="mb-3 font-medium text-accent">{children}</p> : null)

const tags = { div, h1, h2, li }
const ease = [0.2, 0.8, 0.2, 1]
const rise = { hide: { y: '115%', rotate: 6 }, show: { y: 0, rotate: 0, transition: { duration: 0.8, ease } } }
const inView = { initial: 'hide', whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } }

/* Heading whose words rise into place, one after another */
export function Words({ as = 'h2', children, className = '' }) {
  const Tag = tags[as]
  let on = false
  const words = children.split(' ').map((w) => {
    if (w.startsWith('*')) on = true
    const word = [w.replaceAll('*', ''), on]
    if (w.endsWith('*')) on = false
    return word
  })
  return (
    <Tag className={className} aria-label={children.replaceAll('*', '')} {...inView} transition={{ staggerChildren: Math.min(0.045, 0.7 / words.length) }}>
      {words.map(([w, green], i) => (
        <span key={i} className={`${green ? 'text-accent ' : ''}inline-block overflow-hidden align-top whitespace-pre pb-[.16em] -mb-[.16em]`} aria-hidden="true">
          <MI className="inline-block not-italic origin-bottom-left" variants={rise}>{w}</MI>{' '}
        </span>
      ))}
    </Tag>
  )
}

/* Paragraph that fills from faint to white as it scrolls up the screen */
export function FillText({ children, className = '' }) {
  const words = children.split(' ')
  const ref = useScrollFrame((el) => {
    const r = el.getBoundingClientRect()
    const p = reducedMotion() ? 1 : clamp((innerHeight * 0.92 - r.top) / (innerHeight * 0.45 + r.height * 0.4))
    const n = Math.ceil(p * words.length)
    ;[...el.children].forEach((s, i) => s.classList.toggle('on', i < n))
  })
  return <p ref={ref} className={`fill ${className}`}>{words.map((w, i) => <span key={i}>{w} </span>)}</p>
}

const fade = { hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

export function Reveal({ children, as = 'div', ...rest }) {
  const Tag = tags[as]
  return <Tag {...inView} variants={fade} {...rest}>{children}</Tag>
}

export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true })
  useEffect(() => {
    if (!seen) return
    const show = (n) => { ref.current.textContent = Math.round(n).toLocaleString('en-US') + suffix }
    if (reducedMotion()) return show(to)
    const run = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: show })
    return () => run.stop()
  }, [seen, to, suffix])
  return <span ref={ref}>0{suffix}</span>
}

export function Faq({ items, title = 'Frequently Asked *Questions*' }) {
  return (
    <section className="section grid gap-7 lg:grid-cols-[1fr_1.5fr] lg:gap-12.5">
      <Words>{title}</Words>
      <div>
        {items.map(([q, a]) => (
          <details key={q} name="faq" className="group border-t border-line last:border-b">
            <summary className="flex items-center justify-between gap-6 py-6 text-[clamp(19px,1.7vw,27px)] leading-[1.3] list-none [&::-webkit-details-marker]:hidden">
              {q}<span className="plus flex-none size-4.5 transition-[rotate] duration-250 group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="pb-6.5 max-w-[66ch] text-ash">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Tabs({ tabs, value, onChange, label }) {
  return (
    <div className="flex flex-wrap gap-2.5 my-8" role="group" aria-label={label}>
      {tabs.map((t) => (
        <button key={t} type="button" className="pill" aria-pressed={t === value} onClick={() => onChange(t)}>{t}</button>
      ))}
    </div>
  )
}

export const Chips = ({ items, className = '' }) => (
  <ul className={`flex flex-wrap gap-3 ${className}`}>{items.map((v) => <li key={v} className="chip">{v}</li>)}</ul>
)

export const Arrow = ({ className = '' }) => (
  <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M5 19 19 5M8 5h11v11" /></svg>
)

export const Btn = ({ to, children, ghost, className = '' }) => {
  const cls = `btn ${ghost ? 'btn-ghost' : ''} ${className}`
  return /^(tel|https?|mailto):/.test(to)
    ? <a className={cls} href={to}>{children}</a>
    : <Link className={cls} to={to}>{children}</Link>
}
