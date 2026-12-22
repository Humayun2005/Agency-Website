import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gallery, packages, reviews, services } from '../data.js'
import { clamp, reducedMotion, useScrollFrame } from '../hooks.js'
import { Arrow, Reveal, Tabs, Words } from './ui.jsx'

const cols = { 2: '', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4' }

export function Packages({ tabs = Object.keys(packages), title, intro }) {
  const [tab, setTab] = useState(tabs[0])
  return (
    <section className="section" id="packages">
      {title && <Words>{title}</Words>}
      {intro && <p className="max-w-[62ch] mt-5">{intro}</p>}
      {tabs.length > 1 && <Tabs tabs={tabs} value={tab} onChange={setTab} label="Package type" />}
      <div className={`grid items-start gap-gap mt-8 sm:grid-cols-2 ${cols[packages[tab].length]}`} key={tab}>
        {packages[tab].map((p) => <Pack key={p.name} p={p} />)}
      </div>
    </section>
  )
}

function Pack({ p }) {
  const [all, setAll] = useState(false)
  const items = all ? p.items : p.items.slice(0, 8)
  return (
    <article className="flex flex-col p-7 rounded-box border border-black hover:bg-soft">
      <h3>{p.name}</h3>
      <p className="my-3.5 text-[clamp(46px,4vw,70px)] leading-[1.1] tracking-[-.04em]">{p.old && <del className="mr-3 text-[.42em] tracking-normal text-mute">{p.old}</del>}{p.price}</p>
      {p.note && <p className="mb-3 text-[16px] leading-[1.4] text-mute">{p.note}</p>}
      <ul className="mb-5 pt-4 border-t border-line text-[16px] leading-[1.4]">{items.map((i) => <li key={i} className={`relative py-1.25 pl-6 before:absolute before:left-0.5 before:top-3 before:size-2 before:rounded-full ${/^No /.test(i) ? 'text-mute before:bg-[#bbb]' : 'before:bg-accent'}`}>{i}</li>)}</ul>
      {p.items.length > 8 && <button type="button" className="-mt-3 mb-3.5 py-2.5 text-left text-[16px] underline underline-offset-4" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : `Show all ${p.items.length} features`}</button>}
      <Link className="btn" to={`/contact?package=${encodeURIComponent(`${p.name} (${p.price})`)}`}>Order Now</Link>
    </article>
  )
}

export function Gallery({ tabs = Object.keys(gallery), title, initial }) {
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : tabs[0])
  const [at, setAt] = useState(null)
  const dlg = useRef(null)
  const items = gallery[tab]
  const sites = tab === 'Website Design'
  const step = (d) => setAt((at + d + items.length) % items.length)
  return (
    <section className="section">
      {title && <Words>{title}</Words>}
      {tabs.length > 1 && <Tabs tabs={tabs} value={tab} onChange={setTab} label="Portfolio category" />}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-gap mt-8" key={tab}>
        {items.map((src, i) => (
          <button key={src} type="button" className={`group overflow-hidden rounded-[18px] sm:rounded-box border border-[#ececec] bg-soft ${sites ? 'aspect-3/4' : 'aspect-square'}`} onClick={() => { setAt(i); dlg.current.showModal() }} aria-label={`Open ${tab} sample ${i + 1}`}>
            <img className={`size-full object-cover ${sites ? 'object-top transition-[object-position] duration-4000 group-hover:object-bottom' : 'transition-[scale] duration-600 group-hover:scale-104'}`} src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dlg} className="open:flex flex-col w-[min(700px,94vw)] max-h-[92vh] rounded-box bg-white" aria-label={`${tab} sample`} onClose={() => setAt(null)}
        onKeyDown={(e) => { if (at === null) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {at !== null && (
          <>
            <div className="flex-1 min-h-0 overflow-auto"><img className="w-full" src={items[at]} alt={`${tab} sample ${at + 1}`} /></div>
            <p className="flex flex-wrap items-center justify-center gap-2.5 p-3.5">
              <button type="button" className="pill px-4.5" onClick={() => step(-1)}>Previous</button>
              <span>{at + 1} / {items.length}</span>
              <button type="button" className="pill px-4.5" onClick={() => step(1)}>Next</button>
              <button type="button" className="pill px-4.5" onClick={() => dlg.current.close()}>Close</button>
            </p>
          </>
        )}
      </dialog>
    </section>
  )
}

/* Desktop: pins and slides sideways while you scroll. Touch: a swipeable row. */
export function ServiceTrack() {
  const track = useRef(null)
  const ref = useScrollFrame((el) => {
    const t = track.current
    const pin = innerWidth > 1000 && !reducedMotion()
    if (!pin) { el.style.height = ''; t.style.transform = ''; return }
    const dist = Math.max(0, t.scrollWidth - innerWidth)
    el.style.height = `${dist + innerHeight}px`
    const p = clamp(-el.getBoundingClientRect().top / (dist || 1))
    t.style.transform = `translate3d(${-p * dist}px,0,0)`
  })
  /* keep keyboard focus visible: jump the page to the scroll position that shows the card */
  const focus = (e) => {
    const card = e.target.closest('a')
    if (!card || innerWidth <= 1000 || !e.target.matches(':focus-visible')) return
    track.current.parentElement.scrollLeft = 0
    window.scrollTo({ top: ref.current.offsetTop + Math.max(0, card.offsetLeft - 60), behavior: 'instant' })
  }
  return (
    <section id="services" ref={ref}>
      <div className="py-12.5 lg:sticky lg:top-0 lg:flex lg:items-center lg:h-screen lg:py-0 lg:overflow-hidden">
        <div className="lg:w-max lg:px-gut" ref={track} onFocus={focus}>
          <div className="mb-7 px-gut lg:flex lg:items-end lg:gap-20 lg:mb-12 lg:px-0">
            <h2 className="lg:whitespace-nowrap text-[clamp(34px,6vw,104px)]">We build solid businesses with design{' '}<br className="max-lg:hidden" />that turns visitors into customers</h2>
            <p className="max-w-[14em] mt-3.5 text-[18px] lg:mt-0 lg:text-[22px]">No templates. No shortcuts. No nonsense!</p>
          </div>
          <div className="flex gap-3.5 px-gut pt-1 pb-2.5 max-lg:overflow-x-auto max-lg:snap-x max-lg:snap-mandatory scroll-px-gut scrollbar-none lg:gap-10 lg:p-0">
            {services.map((s) => (
              <Link key={s.slug} to={`/${s.slug}`} className="group relative flex-[0_0_min(340px,80vw)] snap-start p-6.5 rounded-box border border-black transition-colors duration-300 hover:bg-black hover:text-white lg:flex-none lg:w-[clamp(330px,29vw,480px)] lg:p-7.5">
                <h3 className="text-[clamp(26px,2.5vw,42px)]">{s.name}{s.isNew && <em className="badge">New</em>}</h3>
                <ul className="mt-6.5 text-[18px] lg:text-[21px] leading-[1.75]">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>
                <Arrow className="absolute right-7 bottom-7 size-7" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const round = 'size-14 rounded-full border border-black text-[22px] transition-colors hover:bg-accent hover:border-accent'

export function Reviews() {
  const row = useRef(null)
  const go = (d) => row.current.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: reducedMotion() ? 'instant' : 'smooth' })
  return (
    <section className="section">
      <div className="flex items-end justify-between gap-7.5">
        <Words className="max-w-[13em]">Look At What Our Clients Have To Say About Us</Words>
        <div className="hidden sm:flex gap-2.5">
          <button type="button" className={round} aria-label="Previous reviews" onClick={() => go(-1)}>←</button>
          <button type="button" className={round} aria-label="Next reviews" onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div className="flex gap-gap mt-10 -mx-gut px-gut py-1 overflow-x-auto snap-x snap-mandatory scroll-px-gut scrollbar-none" ref={row} tabIndex="0" role="region" aria-label="Client reviews">
        {reviews.map(([n, t]) => (
          <figure key={n} className="flex-[0_0_min(560px,84vw)] snap-start flex flex-col justify-between gap-10 p-[clamp(26px,2.6vw,44px)] rounded-card bg-soft">
            <blockquote className="text-[clamp(18px,1.45vw,23px)] leading-[1.5]">“{t}”</blockquote>
            <figcaption className="flex items-center gap-3.5 leading-[1.3]"><b className="grid place-items-center size-12 rounded-full bg-accent font-medium" aria-hidden="true">{n[0]}</b><span>{n}<small className="block text-[15px] text-mute">Google review</small></span></figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Rows({ items }) {
  return (
    <ol className="mt-10">
      {items.map(([t, d], i) => (
        <Reveal as="li" key={t} className="grid grid-cols-[46px_1fr] items-baseline gap-2 py-5.5 border-t border-line sm:grid-cols-[1fr_2fr_2.6fr] sm:gap-5 sm:py-7">
          <b className="font-normal text-accent-text">{String(i + 1).padStart(2, '0')}.</b>
          <h3 className="text-row">{t}</h3>
          <p className="max-sm:col-start-2">{d}</p>
        </Reveal>
      ))}
    </ol>
  )
}

export function Points({ title, items }) {
  return (
    <section className="section">
      <Words>{title}</Words>
      <Rows items={items} />
    </section>
  )
}
