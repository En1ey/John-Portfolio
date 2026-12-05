import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { contact, profile, socials } from '../data/site'
import { delay } from '../lib/style'
import { ArrowRight, ArrowUpRight, Check, Copy, Discord, Facebook, Instagram, LinkedIn, Mail, Phone } from './Icons'

const socialIcon = { linkedin: LinkedIn, instagram: Instagram, facebook: Facebook, discord: Discord }
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

const topics = [
  'Website design & development',
  'UI/UX design',
  'Graphic or merchandise design',
  'Business opportunity',
  'Customer support role',
  'Something else',
]

type Fields = { name: string; email: string; topic: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'sent' }
  | { kind: 'handoff' } // opened the visitor's email app; nothing has been sent yet
  | { kind: 'error'; message: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!f.email.trim()) e.email = 'Please enter your email address.'
  else if (!EMAIL_RE.test(f.email.trim())) e.email = 'That email address doesn’t look right.'
  if (!f.topic) e.topic = 'Please choose what this is about.'
  if (f.message.trim().length < 20) e.message = 'Please write a little more (at least 20 characters).'
  return e
}

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800)
    } catch {
      /* clipboard unavailable; the value is still visible to select manually */
    }
  }
  return { copied, copy }
}

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', topic: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const { copied, copy } = useCopy()

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    const next = { ...fields, [k]: e.target.value }
    setFields(next)
    if (touched) setErrors(validate(next))
    if (status.kind !== 'idle' && status.kind !== 'sending') setStatus({ kind: 'idle' })
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    // Honeypot: real visitors never fill this hidden field.
    if ((form.elements.namedItem('company') as HTMLInputElement | null)?.value) return

    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    const firstInvalid = (Object.keys(errs) as (keyof Fields)[])[0]
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const subject = `Portfolio inquiry: ${fields.topic}`
    if (!ENDPOINT) {
      const body = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus({ kind: 'handoff' })
      return
    }

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...(WEB3FORMS_KEY ? { access_key: WEB3FORMS_KEY } : {}),
          subject,
          name: fields.name.trim(),
          email: fields.email.trim(),
          topic: fields.topic,
          message: fields.message.trim(),
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus({ kind: 'sent' })
      setFields({ name: '', email: '', topic: '', message: '' })
      setTouched(false)
    } catch {
      setStatus({
        kind: 'error',
        message: 'Your message couldn’t be sent. Please try again, or email me directly.',
      })
    }
  }

  const fieldClass = (k: keyof Fields) =>
    `peer w-full border-0 border-b bg-transparent px-0 pt-7 pb-3 text-[1.05rem] text-forest outline-none transition-colors placeholder:text-transparent focus:ring-0 ${
      errors[k] ? 'border-[#5a170e]' : 'border-forest/45 focus:border-forest'
    }`

  return (
    <section id="contact" aria-labelledby="contact-title" className="grain relative bg-sage py-16 text-forest sm:py-20 lg:py-24">
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: heading, portrait, channels */}
        <div className="min-w-0 lg:col-span-5">
          <SectionHeading index="06" label="Contact" id="contact-title" tone="sage">
            Let’s
            <br />
            collaborate
          </SectionHeading>

          <div data-reveal className="mt-8 flex items-center gap-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full bg-cream sm:h-28 sm:w-28">
              <Picture
                name="portrait-headshot"
                alt={`Headshot of ${profile.name}`}
                sizes="112px"
                className="absolute inset-x-0 bottom-0 block"
                imgClassName="w-full translate-y-[6%] scale-110"
              />
            </div>
            <p className="max-w-xs text-[1.02rem] leading-relaxed text-forest">
              Have a project, role or idea in mind? Reach me through any of these channels.
            </p>
          </div>

          <ul className="mt-8 border-t border-forest/25">
            <ChannelRow icon={<Mail />} label="Email" value={contact.email} href={`mailto:${contact.email}`}>
              <CopyButton label="email address" active={copied === 'email'} onClick={() => copy('email', contact.email)} />
            </ChannelRow>
            <ChannelRow icon={<Phone />} label="Phone" value={contact.phoneDisplay} href={contact.phoneHref} />
            {socials.map((s) => {
              const Icon = socialIcon[s.id]
              return (
                <ChannelRow key={s.id} icon={<Icon />} label={s.label} value={s.handle} href={s.href ?? undefined} external>
                  {s.id === 'discord' && (
                    <CopyButton label="Discord username" active={copied === 'discord'} onClick={() => copy('discord', s.handle)} />
                  )}
                </ChannelRow>
              )
            })}
          </ul>
        </div>

        {/* Right: form */}
        <div className="min-w-0 lg:col-span-6 lg:col-start-7 lg:pt-10">
          <form ref={formRef} noValidate onSubmit={onSubmit} data-reveal style={delay(100)} aria-describedby="form-note">
            <h3 className="display text-[2.4rem] leading-none text-forest">Send a message</h3>
            <p id="form-note" className="mt-3 text-[0.95rem] text-forest">
              {ENDPOINT
                ? 'All fields are required. I usually reply by email.'
                : 'All fields are required. Pressing the button opens your email app with the message ready to send.'}
            </p>

            <div className="mt-6 grid gap-x-8 sm:grid-cols-2">
              <Field id="name" label="Your name" error={errors.name}>
                <input id="name" name="name" type="text" autoComplete="name" placeholder="Your name" value={fields.name} onChange={set('name')} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={fieldClass('name')} />
              </Field>
              <Field id="email" label="Email address" error={errors.email}>
                <input id="email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="Email address" value={fields.email} onChange={set('email')} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={fieldClass('email')} />
              </Field>
            </div>

            <Field id="topic" label="What’s it about?" error={errors.topic} select>
              <select id="topic" name="topic" value={fields.topic} onChange={set('topic')} aria-invalid={!!errors.topic} aria-describedby={errors.topic ? 'topic-error' : undefined} className={`${fieldClass('topic')} cursor-pointer appearance-none pr-8`}>
                <option value="" disabled>
                  Choose a topic
                </option>
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Message" error={errors.message}>
              <textarea id="message" name="message" rows={4} placeholder="Message" value={fields.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={`${fieldClass('message')} resize-y`} />
            </Field>

            {/* Honeypot */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>
                Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button type="submit" className="btn btn-solid" disabled={status.kind === 'sending'}>
                {status.kind === 'sending' ? 'Sending…' : ENDPOINT ? 'Send message' : 'Write in my email app'}
                <ArrowRight className="btn-arrow" width={18} height={18} />
              </button>
            </div>

            <div aria-live="polite" role="status" className="mt-6 min-h-[1.5rem]">
              {status.kind === 'sent' && (
                <p className="flex items-start gap-3 rounded-sm bg-cream/55 px-4 py-3 text-[0.98rem] text-forest">
                  <Check className="mt-0.5 shrink-0" /> Thank you, your message has been sent. I’ll get back to you by email.
                </p>
              )}
              {status.kind === 'handoff' && (
                <p className="rounded-sm bg-cream/55 px-4 py-3 text-[0.98rem] leading-relaxed text-forest">
                  Your email app should now be open with the message filled in, but <strong>it hasn’t been sent yet</strong>, so
                  press Send there. If nothing opened, email me at{' '}
                  <a className="font-semibold underline underline-offset-4" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                  .
                </p>
              )}
              {status.kind === 'error' && (
                <p role="alert" className="rounded-sm bg-cream/55 px-4 py-3 text-[0.98rem] text-[#5a170e]">
                  {status.message}{' '}
                  <a className="font-semibold underline underline-offset-4" href={`mailto:${contact.email}`}>
                    {contact.email}
                  </a>
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  error,
  select,
  children,
}: {
  id: string
  label: string
  error?: string
  select?: boolean
  children: ReactNode
}) {
  return (
    <div className="relative mt-4">
      {children}
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-1 left-0 text-[0.78rem] font-semibold tracking-[0.08em] text-forest uppercase"
      >
        {label}
      </label>
      {select && (
        <span aria-hidden className="pointer-events-none absolute right-1 bottom-4 text-forest">
          ▾
        </span>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-semibold text-[#5a170e]">
          {error}
        </p>
      )}
    </div>
  )
}

function ChannelRow({
  icon,
  label,
  value,
  href,
  external,
  children,
}: {
  icon: ReactNode
  label: string
  value: string
  href?: string
  external?: boolean
  children?: ReactNode
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-cream transition-colors group-hover:bg-forest-3">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-semibold tracking-[0.12em] text-forest uppercase">{label}</span>
        <span className="block truncate text-[1.02rem] font-medium text-forest">{value}</span>
      </span>
    </>
  )
  return (
    <li data-reveal className="flex items-center justify-between gap-3 border-b border-forest/25 py-3">
      {href ? (
        <a
          href={href}
          className="group flex min-w-0 flex-1 items-center gap-4"
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {content}
          {external && <ArrowUpRight className="ml-auto shrink-0 opacity-50 transition-opacity group-hover:opacity-100" width={18} height={18} />}
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-4">{content}</div>
      )}
      {children}
    </li>
  )
}

function CopyButton({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={active ? `Copied ${label}` : `Copy ${label}`}
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-forest/35 px-3 text-xs font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
    >
      {active ? <Check width={15} height={15} /> : <Copy width={15} height={15} />}
      {active ? 'Copied' : 'Copy'}
    </button>
  )
}
