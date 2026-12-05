import { contact, navItems, profile, socials } from '../data/site'
import { ArrowUp, ArrowUpRight } from './Icons'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-cream">
      <div className="container-x pt-16 pb-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-script text-[clamp(2.8rem,5vw,4rem)] leading-none text-sage-soft">Get in touch</p>
            <a
              href={`mailto:${contact.email}`}
              className="group mt-6 inline-flex max-w-full items-center gap-3 text-[clamp(1.1rem,2.4vw,1.8rem)] font-medium break-all"
            >
              <span className="link-u">{contact.email}</span>
              <ArrowUpRight className="shrink-0 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/65">Navigate</p>
            <ul className="grid grid-cols-2 gap-y-2.5 lg:grid-cols-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="link-u text-cream/85 hover:text-cream">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5 text-cream/65">Elsewhere</p>
            <ul className="space-y-2.5">
              {socials.map((s) => (
                <li key={s.id}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noreferrer" className="link-u text-cream/85 hover:text-cream">
                      {s.label}
                    </a>
                  ) : (
                    <span className="text-cream/85">
                      {s.label} <span className="text-cream/65">· {s.handle}</span>
                    </span>
                  )}
                </li>
              ))}
              <li>
                <a href={contact.phoneHref} className="link-u text-cream/85 hover:text-cream">
                  {contact.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display mt-12 text-center text-[clamp(4.5rem,19.5vw,19rem)] leading-[0.78] whitespace-nowrap text-forest-3 select-none"
        >
          {profile.firstName}
        </p>

        <div className="mt-6 flex flex-col-reverse items-start justify-between gap-6 border-t border-cream/15 pt-8 text-sm text-cream/65 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-3 font-medium text-cream"
            aria-label="Back to top"
          >
            Back to top
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/30 transition-[background-color,color,transform] duration-500 group-hover:-translate-y-1 group-hover:bg-cream group-hover:text-forest">
              <ArrowUp />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
