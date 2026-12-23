import { logoTabs, serviceFaqs, site } from '../data.js'
import { useTitle } from '../hooks.js'
import { Btn, Eyebrow, Faq, Hi, Reveal, Words } from '../components/ui.jsx'
import { Cycle, Gallery, Packages, Points, Showcase, TextRows, Trust } from '../components/Blocks.jsx'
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
  points: ({ k, title, body, items }) => <Points eyebrow={k} title={title} text={body} items={items} />,
  cta: Cta,
}

export default function Service({ service: s }) {
  useTitle(`${s.name} | Northlane Design Agency`)
  const ask = `/contact?service=${encodeURIComponent(s.name)}`
  const full = s.name.endsWith('Services') ? s.name : `${s.name} Services`
  return (
    <>
      <section className="section glow pt-[clamp(32px,5vw,90px)]">
        <Words as="h1" className="text-[clamp(44px,8.6vw,168px)] leading-[1.06] tracking-[-.045em]">{full}</Words>
        <p className="mt-[clamp(18px,2.4vw,40px)] max-w-[62em] text-[clamp(18px,1.75vw,30px)] leading-[1.45]"><strong className="font-medium text-accent">{s.h1}.</strong> {s.intro}</p>
      </section>
      <Showcase wall={s.wall} sites={s.sites} img={s.img} art={s.art} photo={s.photo} />
      <section className="section text-center py-[clamp(56px,8vw,150px)]">
        <Words className="max-w-[17em] mx-auto text-[clamp(34px,5vw,92px)] leading-[1.12]">{s.title}</Words>
        <div className="flex flex-wrap justify-center gap-3 mt-8"><Btn to={ask}>{`Get a Free ${s.name} Quote`}</Btn><Btn ghost to={site.whatsapp}>Let’s Talk</Btn></div>
        <Trust className="justify-center mt-9" />
      </section>
      <TextRows {...s.rows} />
      <Packages eyebrow={s.packs.k} title={s.packs.title} intro={s.packs.body} tabs={[s.packs.tab]} />
      <Cycle {...s.cycle} />
      {s.flow.map((b, i) => { const B = blocks[b.t]; return <B key={i} {...b} ask={ask} /> })}
      <Faq items={s.faqs || serviceFaqs} />
    </>
  )
}
