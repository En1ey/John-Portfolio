import { profile } from '../data/site'
import { ArrowRight } from './Icons'
import { Picture } from './Picture'
import { delay } from '../lib/style'

const disciplines = [
  'Business Development',
  'Website Design & Development',
  'UI/UX Design',
  'Graphic & Merchandise Design',
  'Customer & Chat Support',
]

function GiantName({ outline = false }: { outline?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-[clamp(7.5rem,21%,13rem)] select-none text-center ${
        outline ? 'z-20' : 'z-0'
      }`}
    >
      <span className="rise">
        <span
          className={`display block text-[clamp(5.5rem,21.5vw,22rem)] leading-[0.8] tracking-[0.01em] whitespace-nowrap ${
            outline ? 'text-outline' : 'text-cream'
          }`}
          style={delay(150)}
        >
          {profile.firstName}
        </span>
      </span>
    </div>
  )
}

function Ctas({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href="#projects" className="btn btn-solid">
        View my work <ArrowRight className="btn-arrow" width={18} height={18} />
      </a>
      <a href="#contact" className="btn btn-ghost btn-ghost-on-sage text-forest">
        Contact me
      </a>
    </div>
  )
}

export function Hero() {
  return (
    <section id="home" className="grain relative overflow-hidden bg-sage text-forest">
      <h1 className="sr-only">
        {profile.fullName}, {profile.title}
      </h1>

      <div className="relative h-[min(100svh,1000px)] min-h-[620px] sm:min-h-[760px]">
        {/* Top labels */}
        <div className="container-x relative z-30 flex items-start justify-between pt-24 sm:pt-28">
          <p className="fade-in flex items-baseline gap-3" style={delay(500)}>
            <span className="font-script text-[clamp(2.6rem,5vw,4.2rem)] leading-none text-cream">Creative</span>
            <span className="eyebrow text-forest">Portfolio</span>
          </p>
          <p
            className="fade-in eyebrow hidden max-w-[24rem] text-right leading-relaxed text-forest md:block"
            style={delay(600)}
          >
            {profile.title}
          </p>
        </div>

        <GiantName />

        {/* Portrait */}
        <div
          className="fade-in absolute bottom-0 left-1/2 z-10 h-[72%] -translate-x-1/2 sm:h-[80%] lg:h-[84%]"
          style={{ ...delay(350), aspectRatio: '1563 / 1811' }}
        >
          <Picture
            name="portrait-hero"
            alt={`Portrait of ${profile.name} in a barong, smiling with both hands raised`}
            sizes="(min-width: 1024px) 46vw, 92vw"
            priority
            className="block h-full w-full"
            imgClassName="h-full w-full object-contain object-bottom"
            draggable={false}
          />
        </div>

        <GiantName outline />

        {/* Desktop overlays */}
        <div className="container-x pointer-events-none absolute inset-x-0 bottom-10 z-30 hidden items-end justify-between gap-8 lg:flex">
          <div className="fade-in pointer-events-auto max-w-[23rem]" style={delay(750)}>
            <p className="mb-7 text-[1.02rem] leading-relaxed text-forest">{profile.intro}</p>
            <Ctas />
          </div>
          <div className="fade-in pointer-events-auto text-right" style={delay(850)}>
            <p className="eyebrow mb-4 text-forest/70">What I do</p>
            <ul className="space-y-1.5 text-[1.02rem] font-medium">
              {disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-forest">{profile.fullName}</p>
          </div>
        </div>
      </div>

      {/* Mobile / tablet content under the portrait */}
      <div className="relative z-30 bg-forest text-cream lg:hidden">
        <div className="container-x py-12 sm:py-14">
          <p className="eyebrow mb-3 text-sage-soft">{profile.fullName}</p>
          <p className="max-w-xl text-lg leading-relaxed text-cream/90">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-cream text-forest before:!bg-gold">
              View my work <ArrowRight className="btn-arrow" width={18} height={18} />
            </a>
            <a href="#contact" className="btn btn-ghost btn-ghost-on-forest text-cream">
              Contact me
            </a>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">
            {disciplines.map((d) => (
              <li key={d} className="rounded-full border border-cream/25 px-3.5 py-1.5 text-sm text-cream/85">
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
