import { contexts, coreSkills, skillGroups, toolGroups } from '../data/skills'
import { delay } from '../lib/style'
import { SectionHeading } from './SectionHeading'

const codes: Record<(typeof contexts)[number]['id'], string> = {
  bdr: 'BDR',
  ops: 'OPS',
  chat: 'CHT',
  intern: 'INT',
  study: 'IT',
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative bg-paper-2 py-16 sm:py-20 lg:py-24">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Left: heading + core skills (echoes the Canva "Skills & Expertise" slide) */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeading index="03" label="Skills" id="skills-title">
              Skills &amp;
              <br />
              Expertise
            </SectionHeading>
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Core skills">
              {coreSkills.map((s, i) => (
                <li
                  key={s}
                  data-reveal
                  style={delay(i * 60)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium ${
                    i % 2 ? 'border-forest bg-forest text-cream' : 'border-forest/40 text-forest'
                  }`}
                >
                  {s}
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-8 max-w-sm text-[0.98rem] leading-relaxed text-forest/70">
              No self-rated percentage bars. Each skill is mapped to the roles and projects where I’ve actually used it.
            </p>
          </div>
        </div>

        {/* Right: evidence matrix */}
        <div className="lg:col-span-8">
          <div className="space-y-10">
            {skillGroups.map((g, gi) => (
              <div key={g.title} data-reveal style={delay(gi * 40)}>
                <table className="w-full border-collapse text-left">
                  <caption className="mb-2 text-left">
                    <span className="display text-[1.9rem] leading-none text-forest">{g.title}</span>
                  </caption>
                  <thead>
                    <tr className={`${gi === 0 ? '' : 'sr-only'} border-b border-forest/25 text-[0.7rem] font-semibold tracking-[0.12em] text-forest/70 uppercase`}>
                      <th scope="col" className="py-2.5 pr-3 font-semibold">
                        <span className="sr-only">Skill</span>
                      </th>
                      {contexts.map((c) => (
                        <th key={c.id} scope="col" className="w-11 py-2.5 text-center font-semibold sm:w-24" title={c.long}>
                          <span className="sm:hidden" aria-hidden>
                            {codes[c.id]}
                          </span>
                          <span className="hidden sm:inline">{c.short}</span>
                          <span className="sr-only sm:hidden">{c.long}</span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {g.skills.map((s) => (
                      <tr key={s.name} className="group border-b border-forest/10 transition-colors hover:bg-paper">
                        <th scope="row" className="py-2.5 pr-3 text-[0.98rem] font-medium text-forest">
                          {s.name}
                        </th>
                        {contexts.map((c) => {
                          const used = s.used.includes(c.id)
                          return (
                            <td key={c.id} className="w-11 text-center sm:w-24">
                              <span
                                className={`inline-block h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                                  used ? 'bg-sage-deep group-hover:scale-125' : 'border border-forest/15'
                                }`}
                                aria-hidden
                              />
                              <span className="sr-only">{used ? 'Used' : 'Not used'}</span>
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>

          <dl data-reveal className="mt-6 grid gap-x-8 gap-y-1.5 text-sm text-forest/70 sm:grid-cols-2">
            {contexts.map((c) => (
              <div key={c.id} className="flex gap-3">
                <dt className="w-24 shrink-0 font-semibold text-forest/80">
                  <span className="sm:hidden">{codes[c.id]}</span>
                  <span className="hidden sm:inline">{c.short}</span>
                </dt>
                <dd>{c.long}</dd>
              </div>
            ))}
          </dl>

          {/* Tools */}
          <div className="mt-14 border-t border-forest/15 pt-8">
            <h3 data-reveal className="display text-[1.9rem] leading-none text-forest">
              Tools &amp; software
            </h3>
            <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-3 xl:grid-cols-5">
              {toolGroups.map((t, i) => (
                <div key={t.title} data-reveal style={delay(i * 50)}>
                  <dt className="eyebrow text-forest/70">{t.title}</dt>
                  {t.tools.map((tool) => (
                    <dd key={tool} className="mt-1.5 text-[1.05rem] font-medium text-forest">
                      {tool}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
