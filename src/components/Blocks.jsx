import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gallery, packages, reviews, services, site } from '../data.js'
import { clamp, reducedMotion, useScrollFrame } from '../hooks.js'
import { arts } from './Art.jsx'
import { Arrow, Eyebrow, Reveal, Tabs, Words } from './ui.jsx'

const cols = { 2: '', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4' }

const head = 'text-[clamp(30px,3.6vw,64px)]'

export function Packages({ tabs, title, intro, eyebrow, id = 'packages' }) {
  const [tab, setTab] = useState(tabs[0])
  return (
    <section className="section" id={id}>
      <Eyebrow>{eyebrow}</Eyebrow>
      {title && <Words className={head}>{title}</Words>}
      {intro && <p className="max-w-[80ch] mt-4 text-ash">{intro}</p>}
      {tabs.length > 1 && <Tabs tabs={tabs} value={tab} onChange={setTab} label="Package type" />}
      <div className={`grid items-start gap-gap mt-8 sm:grid-cols-2 ${cols[packages[tab].length]}`} key={tab}>
        {packages[tab].map((p) => <Pack key={p.name} p={p} />)}
      </div>
    </section>
  )
}

const orderLink = (p) => `/contact?package=${encodeURIComponent(`${p.name} (${p.price})`)}`

/* Price, feature list and "show all" */
function PackInfo({ p }) {
  const [all, setAll] = useState(false)
  const items = all ? p.items : p.items.slice(0, 8)
  return (
    <>
      <p className="my-3.5 text-[clamp(46px,4vw,70px)] leading-[1.1] tracking-[-.04em] text-accent">{p.old && <del className="mr-3 text-[.42em] tracking-normal text-mute">{p.old}</del>}{p.price}</p>
      {p.note && <p className="mb-3 text-[16px] leading-[1.4] text-mute">{p.note}</p>}
      <ul className="mb-5 pt-4 border-t border-line text-[16px] leading-[1.4]">{items.map((i) => <li key={i} className={`relative py-1.25 pl-6 before:absolute before:left-0.5 before:top-3 before:size-2 before:rounded-full ${/^No /.test(i) ? 'text-mute before:bg-line' : 'before:bg-accent'}`}>{i}</li>)}</ul>
      {p.items.length > 8 && <button type="button" className="block -mt-3 mb-3.5 py-2.5 text-left text-[16px] underline underline-offset-4" aria-expanded={all} onClick={() => setAll(!all)}>{all ? 'Show less' : `Show all ${p.items.length} features`}</button>}
    </>
  )
}

const Pack = ({ p }) => (
  <article className="flex flex-col p-7 rounded-box glass transition-colors duration-300 hover:border-accent hover:bg-accent/8">
    <h3>{p.name}</h3>
    <PackInfo p={p} />
    <Link className="btn" to={orderLink(p)}>Order Now</Link>
  </article>
)

/* Picture beside a paragraph: { photo } fills the frame, { art }, { img }, { site } screenshot, { quad } four samples, { posts } social posts */
function RowPic({ art, img, site: shot, quad, posts, photo }) {
  const Art = arts[art]
  if (photo) return <img className="size-full object-cover transition-[scale] duration-800 ease-out-soft group-hover:scale-105" src={photo} alt="" loading="lazy" />
  if (Art) return <Art />
  if (quad) return <div className="grid grid-cols-2 gap-[4%] h-full aspect-square mx-auto">{quad.map((q) => <img key={q} className="size-full min-h-0 object-cover rounded-[18px]" src={q} alt="" loading="lazy" />)}</div>
  if (shot) return <div className="overflow-hidden h-full rounded-[18px] border border-white/20"><img className="size-full object-cover object-top transition-[object-position] duration-4000 group-hover:object-[50%_35%]" src={shot} alt="" loading="lazy" /></div>
  if (posts) return (
    <div className="flex items-center justify-center gap-[5%] h-full">
      {posts.map((q, i) => (
        <div key={q} className={`w-[44%] p-[2.4%] rounded-[18px] bg-white text-ink ${i ? 'rotate-3 translate-y-[6%]' : '-rotate-3 -translate-y-[6%]'}`} aria-hidden="true">
          <div className="flex items-center gap-2 pb-2"><i className="size-6 rounded-full bg-green" /><i className="h-2 w-1/2 rounded-full bg-ink/20" /></div>
          <img className="w-full aspect-square object-cover rounded-lg" src={q} alt="" loading="lazy" />
          <div className="flex items-center gap-2 pt-2 text-[18px] leading-none"><span className="text-green">♥</span><i className="h-2 w-2/3 rounded-full bg-ink/20" /></div>
        </div>
      ))}
    </div>
  )
  return <img className="size-full object-contain" src={img} alt="" loading="lazy" />
}

/* Paragraphs with a picture: picture left, text right, then the other way round */
export function TextRows({ k, title, body, items }) {
  return (
    <section className="section">
      <div className="text-center"><Eyebrow>{k}</Eyebrow><Words className={`${head} max-w-[20em] mx-auto`}>{title}</Words><p className="max-w-[80ch] mx-auto mt-4 text-ash">{body}</p></div>
      {items.map((r, i) => (
        <article key={r.name} className="grid items-center gap-x-[clamp(28px,6vw,110px)] gap-y-7 mt-[clamp(44px,5.5vw,96px)] sm:grid-cols-2">
          <Reveal className={`group panel overflow-hidden aspect-4/3 ${r.pic.photo ? '' : 'p-[7%]'} ${i % 2 ? 'sm:order-2' : ''}`}><RowPic {...r.pic} /></Reveal>
          <div>
            <h3 className="text-[clamp(28px,2.9vw,50px)]">{r.name}</h3>
            <p className="mt-4 leading-[1.7] text-ash">{r.text}</p>
          </div>
        </article>
      ))}
    </section>
  )
}

/* Wide picture under the page title: a tilted wall of real work, one photo, or one centred picture */
export function Showcase({ wall, sites, img, art, photo }) {
  const Art = arts[art]
  return (
    <div className="px-gut">
      <Reveal className={`panel relative overflow-hidden ${wall || photo ? 'h-[clamp(280px,50vw,760px)]' : 'grid place-items-center p-[clamp(20px,3vw,48px)]'}`}>
        {wall && (
          <div className={`absolute left-1/2 top-1/2 grid gap-[1.6vw] w-[125%] max-sm:w-[190%] -translate-1/2 -rotate-14 ${sites ? 'grid-cols-4' : 'grid-cols-6'}`}>
            {wall.map((q) => <img key={q} className={`w-full rounded-[1.2vw] object-cover object-top nth-[even]:translate-y-[12%] ${sites ? 'aspect-6/5' : 'aspect-square'}`} src={q} alt="" />)}
          </div>
        )}
        {photo && <img className="size-full object-cover" src={photo} alt="" />}
        {img && <img className="max-w-full max-h-[clamp(260px,42vw,620px)] w-auto h-auto" src={img} alt="" />}
        {Art && <div className="w-full max-w-190"><Art /></div>}
      </Reveal>
    </div>
  )
}

export function Gallery({ tabs = Object.keys(gallery), title, initial, eyebrow }) {
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : tabs[0])
  const [at, setAt] = useState(null)
  const dlg = useRef(null)
  const items = gallery[tab]
  const sites = tab === 'Website Design'
  const step = (d) => setAt((at + d + items.length) % items.length)
  return (
    <section className="section">
      <Eyebrow>{eyebrow}</Eyebrow>
      {title && <Words className={head}>{title}</Words>}
      {tabs.length > 1 && <Tabs tabs={tabs} value={tab} onChange={setTab} label="Portfolio category" />}
      <div className={`grid grid-cols-2 sm:grid-cols-3 gap-gap mt-8 ${sites ? 'lg:grid-cols-4' : 'lg:grid-cols-6'}`} key={tab}>
        {items.map((src, i) => (
          <button key={src} type="button" className={`group overflow-hidden rounded-[18px] sm:rounded-box border border-white/20 bg-soft shadow-[0_24px_48px_-28px_#000] transition-colors hover:border-accent ${sites ? 'aspect-6/5' : 'aspect-square'}`} onClick={() => { setAt(i); dlg.current.showModal() }} aria-label={`Open ${tab} sample ${i + 1}`}>
            <img className={`size-full object-cover ${sites ? 'object-top transition-[object-position] duration-4000 group-hover:object-bottom' : 'transition-[scale] duration-600 group-hover:scale-104'}`} src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dlg} className="open:flex flex-col w-[min(700px,94vw)] max-h-[92vh] rounded-box glass frost text-white" aria-label={`${tab} sample`} onClose={() => setAt(null)}
        onKeyDown={(e) => { if (at === null) return; if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {at !== null && (
          <>
            <div className="flex-1 min-h-0 overflow-auto"><img className={sites ? 'w-full' : 'w-full max-w-105 mx-auto'} src={items[at]} alt={`${tab} sample ${at + 1}`} /></div>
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
            <h2 className="lg:whitespace-nowrap text-[clamp(34px,6vw,104px)]">We build solid businesses with design{' '}<br className="max-lg:hidden" />that turns <span className="text-accent">visitors into customers</span></h2>
            <p className="max-w-[14em] mt-3.5 text-[18px] lg:mt-0 lg:text-[22px]">No templates. No shortcuts. No nonsense!</p>
          </div>
          <div className="flex gap-3.5 px-gut pt-1 pb-2.5 max-lg:overflow-x-auto max-lg:snap-x max-lg:snap-mandatory scroll-px-gut scrollbar-none lg:gap-10 lg:p-0">
            {services.filter((s) => !s.sub).map((s) => (
              <Link key={s.slug} to={`/${s.slug}`} className="group relative flex-[0_0_min(340px,80vw)] snap-start p-6.5 rounded-box glass transition-colors duration-300 hover:bg-accent hover:bg-none hover:text-ink lg:flex-none lg:w-[clamp(330px,29vw,480px)] lg:p-7.5">
                <h3 className="text-[clamp(26px,2.5vw,42px)]">{s.name}{s.isNew && <em className="badge group-hover:bg-ink group-hover:text-white">New</em>}</h3>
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

const round = 'size-14 rounded-full border border-white/45 text-[22px] transition-colors hover:bg-accent hover:border-accent hover:text-ink'

export function Reviews() {
  const row = useRef(null)
  const go = (d) => row.current.scrollBy({ left: d * row.current.clientWidth * 0.8, behavior: reducedMotion() ? 'instant' : 'smooth' })
  return (
    <section className="section">
      <div className="flex items-end justify-between gap-7.5">
        <Words className="max-w-[13em]">Look At What *Our Clients* Have To Say About Us</Words>
        <div className="hidden sm:flex gap-2.5">
          <button type="button" className={round} aria-label="Previous reviews" onClick={() => go(-1)}>←</button>
          <button type="button" className={round} aria-label="Next reviews" onClick={() => go(1)}>→</button>
        </div>
      </div>
      <div className="flex gap-gap mt-10 -mx-gut px-gut py-1 overflow-x-auto snap-x snap-mandatory scroll-px-gut scrollbar-none" ref={row} tabIndex="0" role="region" aria-label="Client reviews">
        {reviews.map(([n, t]) => (
          <figure key={n} className="flex-[0_0_min(560px,84vw)] snap-start flex flex-col justify-between gap-10 p-[clamp(26px,2.6vw,44px)] rounded-card glass">
            <blockquote className="text-[clamp(18px,1.45vw,23px)] leading-[1.5]">“{t}”</blockquote>
            <figcaption className="flex items-center gap-3.5 leading-[1.3]"><b className="grid place-items-center size-12 rounded-full bg-accent text-ink font-medium" aria-hidden="true">{n[0]}</b><span>{n}<small className="block text-[15px] text-mute">Google review</small></span></figcaption>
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
          <b className="font-normal text-accent">{String(i + 1).padStart(2, '0')}.</b>
          <h3 className="text-row">{t}</h3>
          <p className="max-sm:col-start-2">{d}</p>
        </Reveal>
      ))}
    </ol>
  )
}

/* Benefit cards */
export function Points({ eyebrow, title, text, items }) {
  return (
    <section className="section">
      <Eyebrow>{eyebrow}</Eyebrow>
      <Words className={head}>{title}</Words>
      {text && <p className="max-w-[88ch] mt-4 text-ash">{text}</p>}
      <ul className="grid gap-gap mt-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([t, d]) => (
          <Reveal as="li" key={t} className="p-6 rounded-box glass">
            <h3 className="text-[clamp(19px,1.5vw,25px)] text-accent">{t}</h3>
            <p className="mt-2 text-[17px] leading-[1.5] text-ash">{d}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

const stepIcon = [2, 3, 1, 4]

/* Full-cycle process: big cards that slide sideways while you scroll past. Touch: a swipeable row. */
export function Cycle({ title, body, items }) {
  const track = useRef(null)
  const ref = useScrollFrame((el) => {
    const t = track.current
    if (innerWidth <= 1000 || reducedMotion()) { t.style.transform = ''; return }
    const p = clamp((innerHeight * 0.8 - el.getBoundingClientRect().top) / (innerHeight * 0.65))
    t.style.transform = `translate3d(${-p * Math.max(0, t.scrollWidth - el.clientWidth)}px,0,0)`
  })
  return (
    <section className="section px-0 overflow-hidden">
      <div className="grid gap-x-15 gap-y-5 px-gut lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Words className="text-[clamp(36px,5.2vw,92px)]">{title}</Words>
        {body && <p className="text-ash">{body}</p>}
      </div>
      <div className="mt-[clamp(28px,3.6vw,60px)] max-lg:overflow-x-auto max-lg:snap-x max-lg:snap-mandatory scroll-px-gut scrollbar-none motion-reduce:overflow-x-auto" ref={ref} tabIndex="0" role="region" aria-label="Process steps">
        <ol className="flex gap-gap w-max px-gut py-1" ref={track}>
          {items.map(([t, d], i) => (
            <li key={t} className="flex flex-col snap-start w-[min(430px,82vw)] lg:w-[36vw] lg:max-w-160 p-[clamp(24px,2.8vw,48px)] rounded-card glass">
              <div className="flex items-start justify-between"><img className="size-[clamp(80px,8vw,130px)]" src={`/images/step-${stepIcon[i]}.webp`} alt="" loading="lazy" /><b className="font-medium tracking-wide text-accent">STEP {i + 1}</b></div>
              <h3 className="mt-[clamp(20px,2.4vw,40px)] text-[clamp(24px,2.3vw,40px)]">{t}</h3>
              <p className="mt-3 text-ash">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const trust = 'flex items-center gap-2 h-15 px-4.5 py-2.5 rounded-2xl glass text-white'

export const Trust = ({ className = '' }) => (
  <div className={`flex flex-wrap items-center gap-3 ${className}`}>
    <span className="w-full text-[16px] text-mute">Highly Recommended &amp; Trusted By</span>
    <a className={trust} href="https://www.trustpilot.com/review/northlanedesignagency.com"><img className="h-full w-auto" src="/images/image-10.webp" alt="Trustpilot: score 4.2 out of 5" /></a>
    <a className={trust} href={site.social[2][1]}><b>5.0 ★</b> Google</a>
    <a className={trust} href="https://www.bark.com/en/us/company/north-lane-design-agency/Le27zn/"><img className="h-7 w-auto" src="/images/image-12.webp" alt="Bark" /></a>
  </div>
)
