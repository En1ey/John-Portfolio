import { useRef, useState, type MouseEvent } from 'react'
import { projects } from '../data/projects'
import { services } from '../data/services'
import { delay } from '../lib/style'
import { ArrowUpRight } from './Icons'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

const titleOf = (slug: string) => projects.find((p) => p.slug === slug)?.title ?? slug

export function Services() {
  const [hovered, setHovered] = useState<number | null>(null)
  const previewRef = useRef<HTMLDivElement>(null)

  const onMove = (e: MouseEvent) => {
    const el = previewRef.current
    if (!el) return
    el.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 120}px, 0)`
  }

  const current = hovered !== null ? services[hovered] : null

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper pb-16 text-forest sm:pb-20 lg:pb-24">
      <div className="container-x">
        <div className="border-t border-forest/15 pt-14 sm:pt-16 lg:pt-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading index="02" label="Services" id="services-title" className="lg:col-span-7">
            What I <span className="text-sage-deep">do</span>
          </SectionHeading>
          <p data-reveal style={delay(120)} className="max-w-md text-[1.05rem] leading-relaxed text-forest/80 lg:col-span-5 lg:justify-self-end">
            Six ways I can help, from the first client conversation and the brand on a t-shirt to the website and the
            support behind it.
          </p>
        </div>

        <ol className="mt-10 border-t border-forest/15 sm:mt-12" onMouseMove={onMove} onMouseLeave={() => setHovered(null)}>
          {services.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={delay(i * 50)}
              onMouseEnter={() => setHovered(s.preview ? i : null)}
              className="group relative grid gap-3 border-b border-forest/15 py-7 transition-colors duration-500 hover:bg-paper-2 md:grid-cols-12 md:gap-8 md:px-4 lg:py-8"
            >
              <span className="text-sm tabular-nums text-sage-deep md:col-span-1 md:pt-1.5">0{i + 1}</span>
              <h3 className="display text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[0.92] transition-transform duration-500 ease-[var(--ease-out-soft)] md:col-span-5 lg:group-hover:translate-x-2">
                {s.title}
              </h3>
              <div className="md:col-span-6 md:pt-1">
                <p className="max-w-xl text-[1.02rem] leading-relaxed text-forest/85">{s.description}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-forest/70">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-sage-deep" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
                {s.proof.length > 0 && (
                  <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <span className="text-forest/70">See it in</span>
                    {s.proof.map((slug) => (
                      <a
                        key={slug}
                        href={`#work/${slug}`}
                        className="link-u inline-flex items-center gap-1 font-semibold text-forest"
                      >
                        {titleOf(slug)}
                        <ArrowUpRight width={14} height={14} />
                      </a>
                    ))}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>

      {/* Cursor-following preview (desktop, fine pointers only) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-40 hidden transition-transform duration-[400ms] ease-out [@media(hover:hover)_and_(pointer:fine)]:md:block"
      >
        <div
          className={`w-[340px] overflow-hidden rounded-sm shadow-2xl shadow-black/40 transition-[opacity,scale] duration-500 ease-[var(--ease-out-soft)] ${
            current?.preview ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          {services.map(
            (s, i) =>
              s.preview && (
                <Picture
                  key={s.title}
                  name={s.preview}
                  alt=""
                  sizes="340px"
                  className={`${hovered === i ? 'block' : 'hidden'} ${s.previewOnSage ? 'bg-sage p-6' : ''}`}
                  imgClassName={`aspect-[4/3] w-full object-top ${s.previewOnSage ? 'object-contain' : 'object-cover'}`}
                />
              ),
          )}
        </div>
      </div>
    </section>
  )
}
