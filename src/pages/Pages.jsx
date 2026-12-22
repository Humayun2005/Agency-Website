import { Link, useSearchParams } from 'react-router-dom'
import { logoTabs, serviceFaqs, serviceGroups, services, site } from '../data.js'
import blogs from '../blogs.json'
import legal from '../legal.json'
import { useTitle } from '../hooks.js'
import { subTones, tile, tileNum, tilePad, tileText, tones } from '../components/tiles.js'
import { Arrow, Btn, Chips, CountUp, Faq, FillText, Reveal, Words } from '../components/ui.jsx'
import { Gallery, Packages, Points, Reviews } from '../components/Blocks.jsx'
import ContactForm from '../components/LazyForm.jsx'

const Head = ({ title, text }) => (
  <section className="section glow pt-[clamp(40px,6vw,100px)]">
    <Words as="h1" className="text-[clamp(40px,5.6vw,100px)] leading-[1.06] tracking-[-.04em]">{title}</Words>
    {text && <FillText className="big mt-[clamp(28px,4vw,70px)] max-w-[24em]">{text}</FillText>}
  </section>
)

export function About() {
  useTitle('About Us | Expert Web Designers & Marketers in Delaware')
  return (
    <>
      <Head title="Your Trusted and Reliable *Local Web Experts.*" text="It’s more than just a website. We combine unique logo designs with professional web development to create a strong online presence." />
      <section className="section grid items-center gap-[clamp(28px,5vw,90px)] sm:grid-cols-2">
        <div>
          <h2 className="text-[clamp(30px,3.5vw,62px)]">Give Your Business a Professional <span className="text-accent">Digital Presence</span></h2>
          <p className="mt-5.5">Our targeted digital marketing efforts drive traffic and turn visitors into loyal customers. Let’s build your online authority.</p>
          <Btn className="mt-7" to="/contact">Let’s Talk</Btn>
        </div>
        <Reveal className="grid place-items-center aspect-6/5 overflow-hidden rounded-card bg-soft"><img className="max-w-full max-h-full p-[6%]" src="/images/ABOUT-12-1.webp" alt="Samples of Northlane logos and websites" /></Reveal>
      </section>
      <section className="section">
        <div className="grid sm:grid-cols-3 gap-gap">
          <Reveal className={`${tile} ${tilePad} ${tones.accent}`}><div><strong className={tileNum}><CountUp to={1247} suffix="+" /></strong></div><p className={`${tileText} ${subTones.accent}`}>Projects Done</p></Reveal>
          <Reveal className={`${tile} ${tilePad} ${tones.soft}`}><div><strong className={tileNum}><CountUp to={550} suffix="+" /></strong></div><p className={`${tileText} ${subTones.soft}`}>Clients</p></Reveal>
          <Reveal className={`${tile} ${tilePad} ${tones.black}`}><div><strong className={tileNum}><CountUp to={98} suffix="%" /></strong></div><p className={`${tileText} ${subTones.black}`}>Success Rate</p></Reveal>
        </div>
      </section>
      <section className="section grid items-center gap-[clamp(28px,5vw,90px)] sm:grid-cols-2">
        <div className="sm:order-2">
          <h2 className="text-[clamp(30px,3.5vw,62px)]">Our <span className="text-accent">Story</span></h2>
          <p className="mt-5.5">What started as a small team of passionate designers has now grown into a full service digital agency trusted locally. With years of combined expertise in logo designing services, web development, SEO, branding, and affordable social media marketing, we have transformed countless offline businesses into professional digital identities.</p>
          <p className="mt-5.5">We believe every company deserves to grow, be recognized and remembered. That is why we work on projects that don’t just make your company look good but also build trust, drive engagement, and generate growth.</p>
        </div>
        <Reveal className="grid place-items-center aspect-6/5 overflow-hidden rounded-card bg-soft"><img className="max-w-full max-h-full p-[6%]" src="/images/image-6.webp" alt="Two Northlane team members reviewing a design on a tablet" loading="lazy" /></Reveal>
      </section>
      <section className="section">
        <h2>Mission &amp; <span className="text-accent">Vision</span></h2>
        <FillText className="big mt-6">It’s not just about building a website or a logo, it’s about creating your complete online presence. We handle all the technical and creative details so you can focus on running your business seamlessly.</FillText>
        <Chips className="mt-10" items={['Creativity First', 'Transparency', 'Quality & Precision', 'Client Success', 'Innovation']} />
      </section>
      <Gallery tabs={logoTabs} title="We Pride Ourselves On Designing Award-Winning Logos For *Our Clients*" />
      <Reviews />
      <Faq items={serviceFaqs} />
    </>
  )
}

export function Services() {
  useTitle('Our Services')
  return (
    <>
      <Head title="Our *Services*" text="From your first logo to your first thousand customers, and now from manuscript to bookshelf and manual to automatic." />
      {serviceGroups.map((g) => (
        <section className="section py-7.5 grid gap-7.5 lg:grid-cols-[1fr_2fr]" key={g}>
          <h2 className="pt-6 text-[clamp(26px,2.6vw,44px)]">{g}</h2>
          <div>
            {services.filter((s) => s.group === g).map((s) => (
              <Link key={s.slug} className="grid grid-cols-[1fr_28px] sm:grid-cols-[1.2fr_1.3fr_28px] items-center gap-x-3.5 gap-y-1.5 sm:gap-6 py-7 border-t border-line transition-[padding,color] duration-300 hover:pl-4 hover:text-accent" to={`/${s.slug}`}><strong className="font-normal text-[clamp(24px,2.3vw,38px)] leading-[1.2]">{s.name}{s.isNew && <em className="badge">New</em>}</strong><span className="max-sm:row-start-2">{s.blurb}</span><Arrow /></Link>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}

export function Pricing() {
  useTitle('Affordable Web Design & Digital Marketing Packages | Pricing')
  return (
    <>
      <Head title="Where *Affordability* Meets Excellence" text="Get the best value for your investment." />
      <Packages />
      <section className="section grid items-center gap-[clamp(28px,5vw,90px)] sm:grid-cols-2">
        {services.filter((s) => s.quote).map((s) => (
          <div key={s.slug} className="panel p-[clamp(26px,4vw,70px)]">
            <h2 className="text-[clamp(30px,3.5vw,62px)]">{s.name}</h2>
            <p className="mt-4 mb-7 text-ash">{s.blurb} Priced around your project.</p>
            <Btn className="mt-7" to={`/contact?service=${encodeURIComponent(s.name)}`}>Get a Free Quote</Btn>
          </div>
        ))}
      </section>
      <Faq items={serviceFaqs} />
    </>
  )
}

const perks = [['Stealer Deals', 'Packages that start at just $25.'], ['100% Original', 'Custom design work, never a template.'], ['Faster Turnaround', 'Initial logo concepts in 24-48 hours.'], ['Impeccable Quality', 'Every detail checked before delivery.']]

export function Portfolio() {
  useTitle('Our Work & Case Studies | Creative Web Design Portfolio')
  const [params] = useSearchParams()
  return (
    <>
      <Head title="Take a Sneak Peek at Our *Portfolio*" text="Our team of experts transform innovative ideas into cutting-edge web designs." />
      <Gallery key={params.get('tab')} initial={params.get('tab')} />
      <Points title="Get Recognized in a *Blink of an Eye*" items={perks} />
      <Faq items={serviceFaqs} />
    </>
  )
}

export function Blogs() {
  useTitle('Digital Marketing & Design Insights')
  return (
    <>
      <Head title="Our *Blogs*" />
      <section className="section pt-2.5 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-gap gap-y-11">
        {blogs.map((b) => (
          <a key={b.url} href={b.url} target="_blank" rel="noreferrer">
            <img className="w-full aspect-3/2 object-cover rounded-box" src={b.img} alt="" loading="lazy" />
            <small className="block mt-4.5 mb-1.5 text-[16px] text-accent">{b.cat}</small>
            <h2 className="text-[clamp(21px,1.7vw,28px)] leading-[1.3] tracking-[-.01em]">{b.title}</h2>
            <span className="inline-block mt-3 underline underline-offset-5">Read More</span>
          </a>
        ))}
      </section>
    </>
  )
}

const card = 'p-7 rounded-box bg-soft wrap-anywhere leading-[1.4] transition-colors hover:bg-accent hover:text-ink'
const cap = 'block mb-2.5 sm:mb-10 text-[16px]'

export function Contact() {
  useTitle('Contact Northlane Design Agency | Get a Free Quote Today')
  return (
    <>
      <Head title="Contact *Us*" text="We can’t wait to hear from you! Tell us what you need and we’ll reply with a free estimation." />
      <section className="section"><ContactForm numbered /></section>
      <section className="section grid sm:grid-cols-2 xl:grid-cols-4 gap-gap">
        <a className={card} href={site.tel}><small className={cap}>Call or Text</small>{site.phone}</a>
        <a className={card} href={site.whatsapp}><small className={cap}>WhatsApp</small>{site.phone}</a>
        <a className={card} href={`mailto:${site.email}`}><small className={cap}>Email</small>{site.email}</a>
        <a className={card} href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}><small className={cap}>Visit</small>{site.address}</a>
      </section>
    </>
  )
}

export function Legal({ doc }) {
  const [[, title], ...blocks] = legal[doc]
  useTitle(title)
  return (
    <>
      <Head title={title} />
      <section className="section pt-0 max-w-[60em]">
        {blocks.filter(([, t]) => t !== title).map(([tag, text], i) => {
          const T = tag === 'p' ? 'p' : tag === 'li' ? 'p' : 'h2'
          return <T key={i} className={T === 'h2' ? 'mt-10 mb-2.5 text-[28px]' : `mb-3.5 wrap-anywhere ${tag === 'li' ? "relative pl-5.5 before:absolute before:left-1 before:content-['•']" : ''}`}>{text.replace('tel:', '')}</T>
        })}
      </section>
    </>
  )
}

export function NotFound() {
  useTitle('Page not found')
  return <><Head title="This page isn’t here" text="The link may be old or mistyped." /><section className="section"><Btn to="/">Back to home</Btn></section></>
}
