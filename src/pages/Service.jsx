import { logoTabs, serviceFaqs, site } from '../data.js'
import { useTitle } from '../hooks.js'
import { Btn, Eyebrow, Faq, Hi, Reveal, Words } from '../components/ui.jsx'
import { Gallery, Packages, Points, Steps, Trust } from '../components/Blocks.jsx'
import { arts } from '../components/Art.jsx'

const two = 'section grid items-center gap-[clamp(28px,4vw,70px)] sm:grid-cols-2'
const h = 'text-[clamp(30px,3.3vw,58px)]'

/* Pictures are never stretched past their real size, so they stay sharp */
function Pic({ img, art, lazy }) {
  const Art = arts[art]
  return Art ? <Art /> : <img className="max-w-full max-h-[min(72vh,640px)] w-auto h-auto" src={img} alt="" loading={lazy ? 'lazy' : undefined} />
}

const Cta = ({ title, body, ask }) => (
  <section className="section">
    <Reveal className="panel text-center p-[clamp(28px,4vw,64px)]">
      <h2 className={`${h} max-w-[22em] mx-auto`}><Hi>{title}</Hi></h2>
      {body && <p className="max-w-[72ch] mx-auto mt-4 text-ash">{body}</p>}
      <div className="flex flex-wrap justify-center gap-3 mt-7"><Btn to={ask}>Get a Quote</Btn><Btn ghost to={site.tel}>Call Now</Btn></div>
    </Reveal>
  </section>
)

const blocks = {
  text: ({ k, title, body }) => (
    <section className="section pb-0 text-center">
      <Eyebrow>{k}</Eyebrow>
      <Words className={h}>{title}</Words>
      <p className="max-w-[88ch] mx-auto mt-4 text-ash">{body}</p>
    </section>
  ),
  split: ({ k, title, body, img, art }) => (
    <section className={two}>
      <Reveal className="grid place-items-center max-sm:order-2"><Pic img={img} art={art} lazy /></Reveal>
      <div><Eyebrow>{k}</Eyebrow><h2 className={h}><Hi>{title}</Hi></h2><p className="mt-5 text-ash">{body}</p></div>
    </section>
  ),
  gallery: ({ k, title, tabs }) => <Gallery eyebrow={k} title={title} tabs={tabs === 'logos' ? logoTabs : tabs} />,
  steps: ({ k, title, items }) => <Steps eyebrow={k} title={title} items={items} />,
  packs: ({ k, title, body, tabs }) => <Packages eyebrow={k} title={title} intro={body} tabs={tabs} />,
  points: ({ k, title, body, items }) => <Points eyebrow={k} title={title} text={body} items={items} />,
  cta: Cta,
}

export default function Service({ service: s }) {
  useTitle(`${s.name} | Northlane Design Agency`)
  const ask = `/contact?service=${encodeURIComponent(s.name)}`
  return (
    <>
      <section className={`${two} glow sm:grid-cols-[1.25fr_1fr]`}>
        <div>
          <h1 className="mb-4 text-[clamp(17px,1.5vw,24px)] leading-[1.4] tracking-normal">{s.h1}</h1>
          <Words className="text-[clamp(36px,4.4vw,78px)] leading-[1.1] font-medium">{s.title}</Words>
          <p className="mt-5 text-ash">{s.intro}</p>
          <div className="flex flex-wrap gap-3 mt-7"><Btn to={site.whatsapp}>Let’s Talk</Btn><Btn ghost to={ask}>Get a Quote</Btn></div>
          <Trust className="mt-8" />
        </div>
        <Reveal className="grid place-items-center"><Pic img={s.img} art={s.art} /></Reveal>
      </section>
      {s.flow.map((b, i) => { const B = blocks[b.t]; return <B key={i} {...b} ask={ask} /> })}
      <Faq items={s.faqs || serviceFaqs} />
    </>
  )
}
