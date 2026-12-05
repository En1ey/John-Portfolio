import { experience } from '../data/experience'
import { delay } from '../lib/style'
import { SectionHeading } from './SectionHeading'

/** Continues the dark Projects block, separated only by a hairline so the two read as one chapter. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-forest pb-16 text-cream sm:pb-20 lg:pb-24">
      <div className="container-x">
        <div className="border-t border-cream/15 pt-14 sm:pt-16 lg:pt-20">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <SectionHeading index="05" label="Experience" id="experience-title" tone="light" className="lg:col-span-8">
              Work <span className="text-sage-soft">experience</span>
            </SectionHeading>
            <p data-reveal style={delay(120)} className="max-w-sm text-[1.05rem] leading-relaxed text-cream/75 lg:col-span-4 lg:justify-self-end">
              From leading an internship build to client-facing support and business development, most recent first.
            </p>
          </div>

          <ol className="mt-10 border-t border-cream/15 sm:mt-12">
            {experience.map((job, i) => {
              const repeatYear = i > 0 && experience[i - 1].year === job.year
              return (
                <li
                  key={job.role}
                  data-reveal
                  style={delay(i * 60)}
                  className="grid gap-3 border-b border-cream/15 py-7 md:grid-cols-12 md:gap-8 lg:py-8"
                >
                  <p
                    className={`display text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.82] md:col-span-2 ${
                      repeatYear ? 'text-cream/35' : 'text-sage-soft'
                    }`}
                  >
                    <time dateTime={job.year}>{job.year}</time>
                  </p>
                  <h3 className="text-[clamp(1.25rem,1.7vw,1.5rem)] leading-snug font-semibold tracking-tight md:col-span-4 md:pt-1">
                    {job.role}
                  </h3>
                  <div className="md:col-span-6 md:pt-1.5">
                    <p className="text-[1.02rem] leading-relaxed text-cream/80">{job.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Focus areas">
                      {job.focus.map((f) => (
                        <li key={f} className="rounded-full border border-cream/20 px-3 py-1 text-[0.82rem] text-cream/85">
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
