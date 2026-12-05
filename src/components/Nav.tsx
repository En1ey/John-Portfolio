import { useEffect, useRef, useState } from 'react'
import { navItems, profile, socials } from '../data/site'
import { useActiveSection, useScrolled } from '../hooks/useActiveSection'
import { ArrowUpRight } from './Icons'

const ids = navItems.map((n) => n.id)

export function Nav() {
  const active = useActiveSection(ids)
  const scrolled = useScrolled(40)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Close the mobile menu if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
        scrolled && !open ? 'bg-paper/85 shadow-[0_1px_0_rgb(29_42_32/0.08)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav aria-label="Primary" className="container-x flex h-[4.5rem] items-center justify-between gap-6">
        <a
          href="#home"
          className={`group relative z-10 flex items-baseline gap-2 transition-colors ${open ? 'text-cream' : 'text-forest'}`}
          onClick={() => setOpen(false)}
        >
          <span className="display text-[1.9rem] leading-none">JHL</span>
          <span className="hidden text-[0.8rem] font-medium tracking-tight opacity-80 sm:inline">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.slice(1, -1).map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative block px-3.5 py-2 text-[0.9rem] font-medium text-forest/75 transition-colors hover:text-forest aria-[current]:text-forest"
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-forest transition-transform duration-500 ease-[var(--ease-out-soft)] ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-solid hidden !px-5 !py-2.5 text-sm lg:inline-flex">
            Contact me <ArrowUpRight className="btn-arrow" width={16} height={16} />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
              open ? 'border-cream/40 text-cream' : 'border-forest/25 text-forest'
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`}
              />
              <span
                className={`absolute left-0 h-px w-5 bg-current transition-transform duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 bg-forest transition-[opacity,visibility] duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        inert={!open}
      >
        <div className="container-x flex h-full flex-col justify-between pt-28 pb-10">
          <ul className="space-y-1">
            {navItems.map((item, i) => (
              <li key={item.id} className="overflow-hidden">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    // Unlock page scrolling first, then scroll; otherwise the jump is cut short.
                    e.preventDefault()
                    setOpen(false)
                    window.setTimeout(() => {
                      document.getElementById(item.id)?.scrollIntoView()
                      history.replaceState(null, '', `#${item.id}`)
                    }, 40)
                  }}
                  aria-current={active === item.id ? 'true' : undefined}
                  className="display flex items-baseline gap-4 text-[clamp(2.8rem,11vw,4.5rem)] text-cream/60 transition-[color,transform] duration-700 ease-[var(--ease-out-soft)] hover:text-cream aria-[current]:text-cream"
                  style={{ transform: open ? 'none' : 'translateY(100%)', transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
                >
                  <span className="font-sans text-xs tracking-widest text-sage-soft">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
            {socials
              .filter((s) => s.href)
              .map((s) => (
                <li key={s.id}>
                  <a href={s.href!} target="_blank" rel="noreferrer" className="link-u">
                    {s.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </header>
  )
}
