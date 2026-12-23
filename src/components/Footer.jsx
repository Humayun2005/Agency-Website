import { Link } from 'react-router-dom'
import { services, site } from '../data.js'
import ContactForm from './LazyForm.jsx'
import { toTop } from '../smooth.js'
import { Words } from './ui.jsx'

const link = 'block py-1.25 text-ash wrap-anywhere hover:text-accent'
const head = 'mb-4 text-[26px]'

export default function Footer({ showForm }) {
  return (
    <footer className="mt-10 border-t border-white/20 px-gut pt-[clamp(60px,7vw,130px)] pb-7.5 bg-deep/75 rounded-t-card">
      {showForm && (
        <section id="quote">
          <Words className="max-w-[13em]">Begin Your Digital Journey With *Northlane Design Agency*</Words>
          <p className="max-w-[62ch] mt-5">Fill up the contact form, write your tailored requirement and receive a free estimation.</p>
          <ContactForm className="max-w-305 mt-12.5" />
        </section>
      )}
      <div className="grid gap-10 mt-[clamp(50px,6vw,110px)] text-[17px] leading-[1.6] sm:grid-cols-2 xl:grid-cols-[1.5fr_1.1fr_.8fr_1.5fr_auto]">
        <div>
          <h3 className={head}>About Us</h3>
          <p className="text-ash">At Northlane Design Agency, your success is our success. With a combined experience of 20 years, we’re motivated to help you make the best digital decisions.</p>
        </div>
        <div>
          <h3 className={head}>Services</h3>
          {services.filter((s) => !s.sub).map((s) => <Link key={s.slug} className={link} to={`/${s.slug}`}>{s.name}</Link>)}
          <Link className={link} to="/services">All Services</Link>
        </div>
        <div>
          <h3 className={head}>Quick Links</h3>
          {[['/', 'Home'], ['/about-us', 'About'], ['/pricing', 'Pricing'], ['/blogs', 'Blogs'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']].map(([to, t]) => <Link key={to} className={link} to={to}>{t}</Link>)}
        </div>
        <div>
          <h3 className={head}>USA</h3>
          <p className="text-ash">{site.address}</p>
          <a className={link} href={site.tel}>{site.phone}</a>
          <a className={link} href={`mailto:${site.email}`}>{site.email}</a>
          <a className={link} href={`mailto:${site.email2}`}>{site.email2}</a>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:col-span-full xl:col-auto xl:flex-col xl:flex-nowrap">
          {site.social.map(([n, u]) => <a key={n} className="pill text-center" href={u} target="_blank" rel="noreferrer">{n}</a>)}
          <button type="button" className="flex items-center justify-end gap-3 min-h-11 ml-auto xl:ml-0 xl:mt-4.5" onClick={() => toTop()}>
            Let’s go up <b className="grid place-items-center size-9 rounded-[10px] bg-accent text-ink" aria-hidden="true">↑</b>
          </button>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 mt-15 pt-6.5 pb-15 sm:pb-0 sm:pr-22.5 border-t border-line text-[15px]">
        <img className="h-14 w-auto" src="/images/logo-light.webp" alt="Northlane Design Agency" loading="lazy" />
        <p>© Copyright 2026. All Rights Reserved</p>
        <p><Link className="mr-6 hover:underline" to="/privacy-policy">Privacy Policy</Link><Link className="mr-6 hover:underline" to="/terms-and-conditions">Terms Of Use</Link></p>
        <img className="h-6.5 w-auto" src="/images/download-11.webp" alt="We accept Visa, American Express, Mastercard, Discover and PayPal" loading="lazy" />
      </div>
    </footer>
  )
}
