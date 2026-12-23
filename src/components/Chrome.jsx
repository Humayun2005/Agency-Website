import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { serviceGroups, services, site } from '../data.js'
import { reducedMotion } from '../hooks.js'
import ContactForm from './LazyForm.jsx'

export function Loader() {
  const [n, setN] = useState(0)
  const [gone, setGone] = useState(() => reducedMotion() || !!sessionStorage.getItem('nl-loaded'))
  useEffect(() => {
    if (gone) return
    const start = performance.now()
    const id = setInterval(() => {
      const p = Math.min(100, Math.round((performance.now() - start) / 9))
      setN(p)
      if (p === 100) {
        clearInterval(id)
        sessionStorage.setItem('nl-loaded', '1')
        setTimeout(() => setGone(true), 650)
      }
    }, 30)
    return () => clearInterval(id)
  }, [gone])
  if (gone) return null
  return (
    <div className={`fixed inset-0 z-150 grid place-content-center bg-page transition-transform duration-600 ease-[cubic-bezier(.7,0,.2,1)] ${n === 100 ? '-translate-y-full' : ''}`} aria-hidden="true">
      <img className="w-[min(360px,68vw)]" src="/images/logo-light.webp" alt="" />
      <p className="absolute right-gut bottom-2.5 text-[clamp(80px,14vw,200px)] leading-none tracking-[-.05em] tabular-nums text-accent">{n}%</p>
    </div>
  )
}

export function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || reducedMotion()) return
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0
    const el = ref.current
    const tick = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      el.style.transform = `translate(${x}px, ${y}px)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = 1
      el.toggleAttribute('data-big', !!e.target.closest?.('a, button, summary, label'))
      if (!raf) raf = requestAnimationFrame(tick)
    }
    addEventListener('pointermove', move, { passive: true })
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])
  return <div ref={ref} className="group fixed left-0 top-0 z-120 pointer-events-none opacity-0" aria-hidden="true"><i className="block size-5 -m-2.5 rounded-full bg-accent transition-[scale,opacity] duration-250 group-data-big:scale-200 group-data-big:opacity-35" /></div>
}

const links = [['/about-us', 'About Us'], ['/portfolio', 'Portfolio'], ['services'], ['/pricing', 'Pricing'], ['/blogs', 'Blog'], ['/contact', 'Contact Us']]

const item = 'py-3.75 border-b border-line max-lg:w-full max-lg:justify-between leading-[1.2] hover:text-accent lg:py-3 lg:border-0'
const bar = 'w-6.5 h-0.75 bg-white transition duration-250'

export function Header() {
  const [open, setOpen] = useState(false)
  const [mega, setMega] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [top, setTop] = useState(true)
  const { pathname } = useLocation()

  useEffect(() => { setOpen(false); setMega(false) }, [pathname])
  useEffect(() => {
    document.body.classList.toggle('lock', open)
    return () => document.body.classList.remove('lock')
  }, [open])
  useEffect(() => {
    let last = scrollY
    const on = () => {
      setTop(scrollY < 40)
      if (Math.abs(scrollY - last) < 6) return
      setHidden(scrollY > last && scrollY > 200)
      last = scrollY
    }
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); setMega(false) } }
    addEventListener('scroll', on, { passive: true })
    addEventListener('keydown', esc)
    return () => { removeEventListener('scroll', on); removeEventListener('keydown', esc) }
  }, [])

  return (
    <header className={`sticky top-0 z-100 flex items-center justify-between h-header px-gut border-b border-white/12 before:absolute before:inset-0 before:-z-1 before:bg-page/70 before:backdrop-blur-xl before:transition-opacity before:duration-300 ${top && !open ? 'before:opacity-0' : ''} transition-transform duration-350 ${hidden && !open && !mega ? '-translate-y-full' : ''}`}>
      <Link to="/"><img className="h-10.5 sm:h-13 w-auto" src="/images/logo-light.webp" width="1200" height="329" alt="Northlane Design Agency, home" /></Link>
      <nav id="nav" aria-label="Main" className={`max-lg:fixed max-lg:inset-x-0 max-lg:top-header max-lg:h-[calc(100dvh-var(--header-h))] max-lg:flex-col max-lg:overflow-y-auto max-lg:bg-page max-lg:px-gut max-lg:pt-2.5 max-lg:pb-10 max-lg:text-[28px] max-lg:transition-[opacity,visibility] max-lg:duration-250 flex lg:items-center lg:gap-[clamp(18px,2.3vw,38px)] lg:text-[17px] ${open ? '' : 'max-lg:invisible max-lg:opacity-0'}`}>
        {links.map(([to, label]) => label ? (
          <NavLink key={to} to={to} className={({ isActive }) => `${item} ${isActive ? 'text-accent' : ''}`}>{label}</NavLink>
        ) : (
          <div key={to} onMouseEnter={() => matchMedia('(min-width: 1001px)').matches && setMega(true)} onMouseLeave={() => matchMedia('(min-width: 1001px)').matches && setMega(false)}>
            <button type="button" className={`${item} flex items-center gap-2.25`} aria-expanded={mega} aria-controls="mega" onClick={(e) => setMega(e.detail && matchMedia('(min-width: 1001px) and (hover: hover)').matches ? true : !mega)}>
              Services
              <svg className={`transition-[rotate] duration-250 ${mega ? 'rotate-180' : ''}`} width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m1 1 5 5 5-5" /></svg>
            </button>
            <div id="mega" className={`lg:absolute lg:inset-x-0 lg:top-full lg:px-gut lg:transition-[opacity,visibility] lg:duration-200 ${mega ? '' : 'max-lg:hidden lg:invisible lg:opacity-0'}`}>
              <div className="grid gap-4.5 my-3.5 p-6 rounded-box glass frost text-[17px] lg:grid-cols-[1fr_1.2fr_2.1fr] lg:gap-7 lg:my-0 lg:px-10 lg:py-9">
                {serviceGroups.map((g) => (
                  <div key={g}>
                    <p className="mb-2 text-mute">{g}</p>
                    <div className={services.filter((s) => s.group === g).length > 6 ? 'lg:columns-2' : ''}>{services.filter((s) => s.group === g).map((s) => (
                      <Link key={s.slug} className="block py-2 text-[21px] leading-[1.3] hover:text-accent" to={`/${s.slug}`} onClick={() => setMega(false)}>{s.name}{s.isNew && <em className="badge">New</em>}</Link>
                    ))}</div>
                  </div>
                ))}
                <Link className="col-span-full border-t border-line pt-5 text-accent hover:text-white" to="/services" onClick={() => setMega(false)}>Explore all services</Link>
              </div>
            </div>
          </div>
        ))}
        <div className="grid gap-2 mt-6.5 text-[18px] lg:hidden">
          <a className="py-1.5" href={site.tel}>{site.phone}</a>
          <a className="py-1.5" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </nav>
      <Link to="/contact" className="flex items-center gap-2.75 py-3 max-lg:ml-auto max-lg:mr-3.5 lg:px-6 lg:rounded-full lg:border lg:border-[#5fd6bd]/60 lg:bg-linear-165 lg:from-[#78c8d2]/20 lg:to-[#145a5f]/25 lg:shadow-[inset_0_1px_0_rgb(255_255_255/.22)] lg:hover:border-accent transition-colors text-[16px] sm:text-[17px] font-semibold"><i className="size-2 rounded-full bg-accent" /> Let’s Work</Link>
      <button type="button" className="grid lg:hidden place-content-center gap-1.25 size-11 -mr-2" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}><i className={`${bar} ${open ? 'translate-y-2 rotate-45' : ''}`} /><i className={`${bar} ${open ? 'opacity-0' : ''}`} /><i className={`${bar} ${open ? '-translate-y-2 -rotate-45' : ''}`} /></button>
    </header>
  )
}

export function FloatingChat() {
  return (
    <a className="fixed right-3.5 bottom-3.5 sm:right-5 sm:bottom-5 z-60 grid justify-items-end gap-2.5" href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
      <span className="max-sm:hidden px-4 py-2.5 rounded-[10px] glass frost text-[15px] leading-[1.4]">Hi! Let’s Chat 😀</span>
      <b className="grid place-items-center size-14.5 rounded-full bg-[#1fa855] text-white">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3-.4-4.300-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.700-1.300v-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.300c-.9.900-1.200 2.200-.3 3.700a9.600 9.600 0 0 0 4 3.900c2.200 1 2.800.8 3.700.7.6-.1 1.500-.6 1.700-1.200.2-.6.200-1.100.1-1.200l-.4-.2Z" /></svg>
      </b>
    </a>
  )
}

/* Shown once per visit, like the discount pop-up on the live site */
export function OfferPopup() {
  const ref = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === '/contact' || sessionStorage.getItem('nl-offer')) return
    const id = setTimeout(() => {
      if (document.body.classList.contains('lock') || document.activeElement?.closest?.('form')) return
      sessionStorage.setItem('nl-offer', '1')
      ref.current?.showModal()
    }, 12000)
    return () => clearTimeout(id)
  }, [pathname])
  return (
    <dialog ref={ref} className="w-[min(980px,94vw)] max-h-[94vh] rounded-[26px] sm:rounded-[36px] glass frost text-white" aria-labelledby="offer-title" onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="relative grid sm:grid-cols-[1fr_1.2fr]">
        <button type="button" className="absolute right-4 top-3.5 z-1 size-11 rounded-full text-[32px] leading-none hover:bg-soft" aria-label="Close offer" onClick={() => ref.current.close()}>×</button>
        <div className="flex items-center justify-between gap-3.5 py-5 pl-6.5 pr-17 bg-accent text-ink text-[16px] sm:flex-col sm:items-start sm:gap-0 sm:p-10 sm:text-[22px]">
          <p>Special Offer</p>
          <strong className="font-normal text-[42px] sm:text-[clamp(90px,11vw,150px)] leading-[.9] tracking-[-.06em]">15%{' '}<br className="max-sm:hidden" />Off</strong>
          <p>On all our services</p>
        </div>
        <div className="px-6 pt-6 pb-2.5 sm:px-10 sm:pt-11 sm:pb-5">
          <h2 id="offer-title" className="text-[27px] sm:text-[34px] sm:pr-7.5">Get Your <span className="text-accent">15% Discount</span></h2>
          <p className="mt-2.5 mb-4 text-[16px]">Fill up the form, write your tailored requirement and receive a free estimation.</p>
          <ContactForm height="min-h-80" compact subject="15% discount request" />
        </div>
      </div>
    </dialog>
  )
}
