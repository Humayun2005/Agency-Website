import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { bundleOffer, gallery, homeFaqs, process, selectedWork, services, site } from '../data.js'
import { clamp, reducedMotion, useScrollFrame, useTitle } from '../hooks.js'
import { subTones, tile, tileNum, tilePad, tileText, tones } from '../components/tiles.js'
import { Btn, CountUp, Faq, FillText, Reveal, Words } from '../components/ui.jsx'
import { Packages, Reviews, Rows, ServiceTrack } from '../components/Blocks.jsx'

const kinds = ['Web Design', 'Logo Design', 'Branding', 'Social Media', 'SEO', 'Publishing', 'Automation']

function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reducedMotion()) return
    const id = setInterval(() => setI((v) => (v + 1) % kinds.length), 2200)
    return () => clearInterval(id)
  }, [])

  /* the tilted window straightens and grows to full screen as you scroll */
  const ref = useScrollFrame((el) => {
    const box = el.querySelector('[data-window]')
    const total = el.offsetHeight - innerHeight
    const p = reducedMotion() ? 0 : clamp((scrollY - el.offsetTop) / (total * 0.75))
    const small = innerWidth < 700
    const from = small ? [[26, 0], [80, 20], [86, 96], [15, 88]] : [[27, 0], [77, 21], [84, 112], [14, 92]]
    const to = [[0, 0], [100, 0], [100, 100], [0, 100]]
    const pts = from.map(([x, y], k) => `${x + (to[k][0] - x) * p}% ${y + (to[k][1] - y) * p}%`)
    box.style.clipPath = `polygon(${pts.join(',')})`
    const head = el.querySelector('h1').offsetHeight + 70
    box.style.top = `${head * (1 - p)}px`
    box.querySelector('[data-reel]').style.transform = `scale(${1.15 - 0.15 * p})`
  })

  const sites = gallery['Website Design']
  const cols = [[sites[0], gallery.Branding[10]], [gallery.Branding[7], sites[3]], [sites[2], gallery['Mobile Apps'][9]], [gallery.Custom[6], sites[5]], [sites[11], gallery.Branding[11]]]

  return (
    <section className="relative h-[200vh] sm:h-[240vh] -mt-(--header-h) motion-reduce:h-auto" ref={ref}>
      <div className="sticky top-0 h-svh overflow-hidden">
        <h1 className="px-gut pt-[calc(var(--header-h)+22px)] sm:pt-[calc(var(--header-h)+5vh)] text-[min(13.4vw,9.5svh)] sm:text-[min(8.9vw,19vh)] leading-[1.12] sm:leading-[1.1] tracking-[-.04em]">
          <span className="sr-only">Affordable website design service in Dover, Delaware</span>
          <span aria-hidden="true" className="block whitespace-nowrap">Delaware’s Best</span>
          <span aria-hidden="true" className="block whitespace-nowrap overflow-hidden pb-[.12em]"><span className="inline-block max-sm:block overflow-hidden align-top pb-[.16em] -mb-[.16em]"><i key={i} className="inline-block not-italic animate-up">{kinds[i]}</i></span> <u className="no-underline max-sm:block">Agency</u></span>
        </h1>
        <div data-window className="absolute inset-0 bg-[#0b0b0b] will-change-[clip-path,top]" aria-hidden="true">
          <div data-reel className="grid h-full grid-cols-3 gap-2 px-2 sm:grid-cols-5 sm:gap-3.5 sm:px-3.5">
            {cols.map((c, k) => <div key={k} className="grid content-start gap-2 sm:gap-3.5 animate-reel even:[animation-direction:reverse] max-sm:nth-[n+4]:hidden">{[...c, ...c].map((s, j) => <img key={j} className="w-full rounded-[14px]" src={s} alt="" />)}</div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

const trust = 'flex items-center gap-2.5 h-18 px-6 py-3 rounded-[20px] bg-black text-white'

const stats = [
  { n: 1247, s: '+', a: 'projects done.', b: 'Logos, websites and brands, delivered.', c: 'accent' },
  { img: '/images/CustomLogo8.webp' },
  { top: 'No templates.', n: 98, s: '%', a: 'success rate.', b: 'No shortcuts. No nonsense!' },
  { n: 550, s: '+', a: 'clients.', b: 'Startups, small businesses and growing enterprises across the USA.' },
  { n: 20, a: 'years of combined experience.', b: 'We’re motivated to help you make the best digital decisions.', c: 'accent' },
  { n: 48, s: 'h', a: 'or less for initial logo concepts.', b: 'And 48-72 hours for your first website layout.', c: 'black' },
  { text: '24/7', a: 'customer support.', b: 'Highly responsive over texts, phone calls and emails.' },
]

const spans = ['sm:col-span-8', 'sm:col-span-6', 'sm:col-span-10', 'sm:col-span-14', 'sm:col-span-10', 'sm:col-span-10', 'sm:col-span-14']

export default function Home() {
  useTitle('Best Web Design Company in Dover Delaware | Northlane Design Agency')
  return (
    <>
      <Hero />

      <section className="section grid items-center gap-x-15 gap-y-6 lg:grid-cols-[1.3fr_auto]">
        <p className="max-w-[34em] text-[clamp(20px,2vw,32px)] leading-[1.4]">We provide affordable website design for all businesses. Our website design experts are based out of Dover, Delaware and we serve the entire United States.</p>
        <div className="flex flex-wrap gap-3"><Btn to="/contact">Get a Quote</Btn><Btn ghost to={site.whatsapp}>Live Chat</Btn></div>
        <div className="lg:col-span-full flex flex-wrap items-center gap-3.5">
          <span className="mr-3.5 text-mute">Highly Recommended &amp; Trusted By</span>
          <a className={trust} href="https://www.trustpilot.com/review/northlanedesignagency.com"><img className="h-full max-h-11.5 w-auto" src="/images/image-10.webp" alt="Trustpilot: score 4.2 out of 5" /></a>
          <a className={trust} href="https://share.google/7zHauuEFpz4jfVBni"><b>5.0 ★</b> Google</a>
          <a className={trust} href="https://www.bark.com/en/us/company/north-lane-design-agency/Le27zn/"><img className="h-full max-h-11.5 w-auto" src="/images/image-12.webp" alt="Bark" /></a>
        </div>
      </section>

      <div className="overflow-hidden py-5 text-[clamp(20px,1.8vw,28px)] text-[#767676]" aria-hidden="true"><div className="flex w-max animate-marquee">{[0, 1].map((k) => <span key={k}>{services.map((s) => <b key={s.slug} className="relative pr-22.5 font-normal after:absolute after:right-10.5 after:top-1/2 after:size-1.5 after:rounded-full after:bg-accent">{s.name}</b>)}</span>)}</div></div>

      <section className="section">
        <Words>Selected Work</Words>
        <div className="grid sm:grid-cols-20 gap-gap mt-9">
          {selectedWork.map((w, i) => (
            <Link key={w.title} to={`/portfolio?tab=${encodeURIComponent(w.tab)}`} className={`group relative h-[92vw] sm:h-[clamp(300px,40vw,680px)] overflow-hidden rounded-card bg-[#111] ${['sm:col-span-13', 'sm:col-span-7', 'sm:col-span-full'][i] || 'sm:col-span-10'}`}>
              {w.strip ? <span className="grid grid-cols-3 sm:grid-cols-5 gap-[1.6vw] h-[130%] px-[1.6vw] -rotate-6 scale-112">{w.strip.map((s) => <img key={s} className="size-full object-cover object-top rounded-[14px] max-sm:nth-[n+4]:hidden transition-[object-position] duration-3000 group-hover:object-[0_45%]" src={s} alt="" loading="lazy" />)}</span> : <img className="size-full object-cover transition-[scale] duration-800 ease-out-soft group-hover:scale-105" src={w.img} alt="" loading="lazy" />}
              <span className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5 flex flex-wrap items-center justify-between gap-2.5 px-4.5 py-3.5 sm:py-3 sm:pl-6.5 sm:pr-3.5 rounded-3xl sm:rounded-full bg-white"><strong className="font-medium text-[clamp(18px,1.5vw,24px)]">{w.title}</strong><span className="flex flex-wrap gap-1.5">{w.tags.map((t) => <i key={t} className="px-3.25 py-1 rounded-full border border-black text-[14px] not-italic">{t}</i>)}</span></span>
            </Link>
          ))}
        </div>
      </section>

      <ServiceTrack />

      <section className="section">
        <FillText className="big lg:indent-[28vw] lg:max-w-[84vw]">Designing websites that convert visitors into customers. We’re Northlane, and we transform your ideas into a powerful business.</FillText>
        <div className="grid sm:grid-cols-2 items-center gap-11 mt-[clamp(40px,6vw,100px)] mb-[clamp(40px,5vw,80px)]">
          <Reveal className="grid place-items-center p-7.5 rounded-card bg-soft"><img src="/images/image-6.webp" alt="Two Northlane team members reviewing a design on a tablet" loading="lazy" /></Reveal>
          <div>
            <p className="mb-6 leading-[1.8]">Northlane Design Agency is based out of Dover, Delaware. We build solid businesses by creating custom logo designs and professional websites so your business can gain trust and credibility. Our web design experts go beyond templates and create websites that communicate your vision and objectives with clarity.</p>
            <p className="mb-6 leading-[1.8]">Whether you’re a startup business aiming to create local awareness or an already established business working to get more clients, we will ensure your company’s identity reflects professionalism, creativity, and reliability.</p>
            <Btn to="/about-us">Discuss Your Idea</Btn>
          </div>
        </div>
        <div className="grid sm:grid-cols-24 gap-gap">
          {stats.map((s, i) => (
            <Reveal key={i} className={`${tile} ${spans[i]} ${tones[s.c] || tones.soft} ${s.img ? 'max-sm:min-h-0 max-sm:aspect-[1.4]' : tilePad}`}>
              {s.img ? <img className="flex-1 size-full object-cover" src={s.img} alt="" loading="lazy" /> : (
                <>
                  <div>{s.top && <small className="block mb-2.5 text-[18px]">{s.top}</small>}<strong className={tileNum}>{s.text || <CountUp to={s.n} suffix={s.s} />}</strong></div>
                  <p className={`${tileText} ${subTones[s.c] || subTones.soft}`}>{s.a}<br />{s.b}</p>
                </>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <Words>We Are Dedicated to Designing Top-Notch Websites For Our Clients</Words>
        <Rows items={process} />
      </section>

      <Packages tabs={['Logo Design', 'Website Design', 'Logo To Website']} title="Affordable Website Design Packages For Every Business" intro="Great websites do not have to break the bank. You just need to invest in the right place. We offer affordable website design packages for small and growing businesses." />

      <section className="section">
        <Reveal className="on-dark rounded-card bg-black text-white p-[clamp(26px,4vw,70px)]">
          <div className="items-end justify-between gap-10 sm:flex">
            <div><p className="text-accent">Special Bundle Offer</p><h2 className="max-w-[14em]">Special Online Logo And Website Design Solution</h2></div>
            <p className="my-3.5 text-[clamp(64px,8vw,140px)] leading-[1.1] tracking-[-.04em] whitespace-nowrap"><del className="mr-3 text-[.42em] tracking-normal text-[#9f9f9f]">{bundleOffer.old}</del>{bundleOffer.price}</p>
          </div>
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-7.5 my-11 pt-9 border-t border-edge text-[17px]">
            {bundleOffer.groups.map(([t, l]) => <div key={t}><h3>{t}</h3><ul className="mt-3.5 text-ash">{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
          </div>
          <Btn to="/contact?package=Special%20Bundle%20Offer%20(%24799)">Order Now</Btn>
        </Reveal>
      </section>

      <Reviews />
      <Faq items={homeFaqs} />
    </>
  )
}
