import { useId, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useSearchParams } from 'react-router-dom'
import { packages, services, site } from '../data.js'
import { budgets, contactSchema } from '../contactSchema.js'

/*
  There is no backend yet. Set VITE_FORM_ENDPOINT to any URL that accepts a JSON POST
  (Formspree, your own API...) and the form will use it. Until then it opens the
  visitor's email app with the message already filled in.
*/
const endpoint = import.meta.env.VITE_FORM_ENDPOINT

/* Which service a package belongs to, so "Order Now" preselects it */
const tabService = { 'Logo Design': 'Logo Design', 'Website Design': 'Web Design', 'Logo To Website': 'Web Design', 'Branding Kit': 'Branding', '2 in 1 Bundles': 'Logo Design', 'Special Offers': 'Logo Design', 'Social Media': 'Social Media Marketing', SEO: 'SEO Services' }
const serviceFor = (pack) => {
  const tab = Object.keys(packages).find((t) => packages[t].some((p) => pack.startsWith(`${p.name} (`)))
  return tab ? tabService[tab] : 'Web Design'
}

const rule = 'min-w-0 pt-8.5 border-t border-line text-[clamp(20px,1.7vw,26px)]'
const num = 'inline-block min-w-[3em] font-normal text-accent-text'

export default function ContactForm({ compact, numbered, className = '', subject = 'New project enquiry' }) {
  const id = useId()
  const [params] = useSearchParams()
  const [status, setStatus] = useState('')
  const pack = compact ? null : params.get('package')
  const asked = services.find((s) => s.name === params.get('service'))?.name
  const first = compact ? services[0].name : asked || (pack && serviceFor(pack))

  const small = compact ? 'text-[14px]' : 'text-[15px]'
  const box = `peer w-full pt-2.5 pb-3.5 bg-transparent border-b border-current rounded-none outline-offset-6 leading-[1.4] aria-invalid:border-[#c4161c] in-[.on-dark]:aria-invalid:border-[#ff8f8f] ${compact ? 'text-[17px]' : 'text-[20px]'}`
  /* the label sits in the field, then floats up on focus or once there is a value */
  const float = `absolute left-0 top-0 ${small} leading-[1.4] pointer-events-none transition-[top,font-size] duration-200 peer-placeholder-shown:not-peer-focus:top-8 ${compact ? 'peer-placeholder-shown:not-peer-focus:text-[17px]' : 'peer-placeholder-shown:not-peer-focus:text-[20px]'}`

  const { register, control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { name: '', email: '', phone: '', services: first ? [first] : [], budget: '', message: pack ? `I would like to order: ${pack}` : '', consent: false },
  })

  const send = async (v) => {
    const data = { Name: v.name, Email: v.email, Phone: v.phone, Services: v.services.join(', '), Budget: v.budget, Message: v.message, 'Text message consent': v.consent ? 'Yes' : 'No' }
    setStatus('')
    if (!endpoint) {
      const body = Object.entries(data).filter(([, x]) => x).map(([k, x]) => `${k}: ${x}`).join('\n')
      location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      return setStatus('mail')
    }
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject, ...data }) })
      if (!r.ok) throw new Error(r.status)
      reset({ name: '', email: '', phone: '', services: compact ? [services[0].name] : [], budget: '', message: '', consent: false })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const aria = (name) => ({ 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${id}${name}-error` : undefined })
  const error = (name) => errors[name] && <p className="err" id={`${id}${name}-error`} role="alert">{errors[name].message}</p>
  const input = (name, label, props) => (
    <div className="relative pt-5.5">
      <input id={id + name} className={box} placeholder=" " {...props} {...register(name)} {...aria(name)} />
      <label className={float} htmlFor={id + name}>{label}</label>
      {error(name)}
    </div>
  )

  const pills = (name, options, legend, multi) => (
    <Controller name={name} control={control} render={({ field }) => {
      const on = (o) => (multi ? field.value.includes(o) : field.value === o)
      const pick = (o) => {
        if (multi) field.onChange(on(o) ? field.value.filter((x) => x !== o) : [...field.value, o])
        else field.onChange(on(o) ? '' : o)
      }
      return (
        <fieldset className={numbered ? `${rule} pb-11 grid gap-6 lg:grid-cols-[1fr_1.4fr]` : 'min-w-0 mt-9'} aria-describedby={errors[name] ? `${id}${name}-error` : undefined}>
          <legend className={numbered ? 'float-left' : 'mb-4 text-[20px]'}>{legend}</legend>
          <div>
            <div className="flex flex-wrap gap-2.5">
              {options.map((o, i) => <button key={o} ref={i ? undefined : field.ref} type="button" className="pill" aria-pressed={on(o)} onClick={() => pick(o)}>{o}</button>)}
            </div>
            {error(name)}
          </div>
        </fieldset>
      )
    }} />
  )
  const choices = !compact && (
    <>
      {pills('services', services.map((s) => s.name), numbered ? <><b className={num}>01.</b> What do you need:</> : 'I am interested in', true)}
      {pills('budget', budgets, numbered ? <><b className={num}>02.</b> Project budget ($)</> : 'My budget is (optional)')}
    </>
  )

  return (
    <form className={className} onSubmit={handleSubmit(send)} noValidate>
      {numbered && <>{choices}<p className={`${rule} pb-3.5`}><b className={num}>03.</b> Your details</p></>}
      <div className={`grid sm:grid-cols-2 ${compact ? 'gap-x-5.5 gap-y-3.5' : 'gap-x-7.5 gap-y-6.5'}`}>
        {input('name', 'Name', { autoComplete: 'name' })}
        {input('email', 'Email', { type: 'email', autoComplete: 'email' })}
        {input('phone', 'Phone Number (optional)', { type: 'tel', autoComplete: 'tel' })}
        {compact && (
          <Controller name="services" control={control} render={({ field }) => (
            <div className="relative pt-5.5">
              <label className={`absolute left-0 top-0 ${small} leading-[1.4]`} htmlFor={id + 'service'}>I am interested in</label>
              <select className={`${box} [&>option]:text-black`} id={id + 'service'} ref={field.ref} value={field.value[0]} onBlur={field.onBlur} onChange={(e) => field.onChange([e.target.value])}>
                {services.map((s) => <option key={s.slug}>{s.name}</option>)}
              </select>
            </div>
          )} />
        )}
        <div className="relative pt-5.5 sm:col-span-full">
          <textarea className={`${box} resize-y`} id={id + 'message'} rows={compact ? 2 : 3} placeholder=" " {...register('message')} {...aria('message')} />
          <label className={float} htmlFor={id + 'message'}>Tell us about your project</label>
          {error('message')}
        </div>
      </div>
      {!numbered && choices}
      {!compact && (
        <label className="flex gap-3.5 mt-8.5 text-[15px] leading-[1.5] cursor-pointer">
          <input type="checkbox" className="flex-none size-6 accent-accent" {...register('consent')} />
          <span>I agree to receive communications by text message regarding customer inquiries, service updates, and project coordination from Northlane Design Agency. You may opt out by replying STOP or ask for more information by replying HELP. Message frequency varies. Message and data rates may apply. See our <Link className="underline" to="/privacy-policy">Privacy Policy</Link>.</span>
        </label>
      )}
      <button data-submit className={`w-full bg-accent text-black transition-colors duration-250 hover:bg-accent-hover disabled:opacity-60 ${compact ? 'min-h-15 mt-5.5 rounded-full text-[19px]' : 'min-h-[clamp(64px,8vw,118px)] mt-8.5 rounded-[clamp(24px,2.6vw,40px)] text-[clamp(20px,2vw,30px)]'}`} disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Submit'}</button>
      <p className="min-h-[1.6em] mt-3.5 text-[17px] [&_a]:underline" role="status">
        {status === 'sent' && 'Thank you! We’ve received your request and will be in touch soon.'}
        {status === 'mail' && <>Your email app should open with the message ready to send. Nothing opened? Write to <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.tel}>{site.phone}</a>.</>}
        {status === 'error' && <>That didn’t go through. Please try again, or email <a href={`mailto:${site.email}`}>{site.email}</a>.</>}
      </p>
    </form>
  )
}
