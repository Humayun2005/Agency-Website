import { serviceFaqs, site } from '../data.js'
import { useTitle } from '../hooks.js'
import { Btn, Chips, Faq, FillText, Reveal, Words } from '../components/ui.jsx'
import { Gallery, Packages, Points } from '../components/Blocks.jsx'
import { AiArt, BookArt } from '../components/Art.jsx'

export default function Service({ service: s }) {
  useTitle(`${s.name} | Northlane Design Agency`)
  const ask = `/contact?service=${encodeURIComponent(s.name)}`
  return (
    <>
      <section className="section pt-[clamp(50px,8vw,130px)]">
        <Words as="h1" className="text-[clamp(42px,7vw,124px)] leading-[1.06] tracking-[-.04em]">{s.h1}</Words>
      </section>
      <section className="section pt-2.5 grid items-center gap-[clamp(28px,5vw,90px)] sm:grid-cols-2">
        <div>
          <h2 className="text-[clamp(30px,3.5vw,62px)]">{s.title}</h2>
          <p className="mt-5.5">{s.intro}</p>
          <div className="flex flex-wrap gap-3 mt-7"><Btn className="mt-1.5" to={ask}>Let’s Talk</Btn><Btn ghost className="mt-1.5" to={site.tel}>Call Now</Btn></div>
        </div>
        <Reveal className="grid place-items-center aspect-6/5 overflow-hidden rounded-card bg-soft">{s.art === 'book' ? <BookArt /> : s.art === 'ai' ? <AiArt /> : <img className="size-full object-contain p-[6%]" src={s.img} alt="" />}</Reveal>
      </section>
      <section className="section"><Chips items={s.list} /></section>
      {s.sections.map((x, i) => (
        <section key={x.title} className="section grid items-center gap-[clamp(28px,5vw,90px)] sm:grid-cols-2">
          <div className={i % 2 ? '' : 'sm:order-2'}><h2 className="text-[clamp(30px,3.5vw,62px)]">{x.title}</h2><p className="mt-5.5">{x.body}</p></div>
          <Reveal className="grid place-items-center aspect-6/5 overflow-hidden rounded-card bg-accent-tint"><img className="size-full object-contain p-[6%]" src={x.img} alt="" loading="lazy" /></Reveal>
        </section>
      ))}
      <Points title={s.pointsTitle} items={s.points} />
      <Gallery tabs={s.tabs} title="In Action With Creative Work" />
      {s.quote ? (
        <section className="section">
          <div className="on-dark rounded-card bg-black text-white p-[clamp(26px,4vw,70px)]">
            <FillText className="big dark">Every project is different, so we price this one around yours. Tell us what you need and get a free estimation.</FillText>
            <Btn className="mt-9" to={ask}>Get a Free Quote</Btn>
          </div>
        </section>
      ) : <Packages tabs={s.packages} title={s.packagesTitle} />}
      <Faq items={s.faqs || serviceFaqs} />
    </>
  )
}
