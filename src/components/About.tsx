import { education, profile } from '../data/site'
import { coreSkills } from '../data/skills'
import { delay } from '../lib/style'
import { Picture } from './Picture'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-paper pt-16 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Portrait column */}
        <div className="min-w-0 lg:col-span-5">
          <figure data-reveal className="lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-[2px] bg-[#a3a7aa]">
              <Picture
                name="portrait-graduation"
                alt={`${profile.name} in graduation attire, holding a Bachelor of Science in Information Technology diploma`}
                sizes="(min-width: 1024px) 38vw, 92vw"
                imgClassName="aspect-[4/5] w-full object-cover object-[50%_35%] transition-transform duration-[1.6s] ease-[var(--ease-out-soft)] hover:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-sm text-forest/70">
              <span>BS Information Technology, USTP</span>
              <span className="tabular-nums">Class of 2025</span>
            </figcaption>
          </figure>
        </div>

        {/* Text column */}
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading index="01" label="About me" id="about-title">
            Hello, I’m
            <br />
            <span className="text-sage-deep">John Henley</span>
          </SectionHeading>

          <p
            data-reveal
            style={delay(120)}
            className="mt-8 text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.35] font-medium tracking-tight text-forest"
          >
            I design websites, products and digital content, and I help the businesses behind them grow.
          </p>

          <div data-reveal style={delay(160)} className="mt-6 space-y-4 text-[1.05rem] leading-relaxed text-forest/80">
            <p>
              I’m an Information Technology graduate of the University of Science and Technology of Southern
              Philippines. My work sits where design, technology and people meet: I enjoy turning ideas into
              eye-catching, usable digital experiences, blending technical skill with an eye for visual detail.
            </p>
            <p>
              During my internship I led developers and QA to build and deploy the KiosCorp inventory system,
              designing its wireframes and prototypes and testing it for accessibility and responsiveness. I’ve since
              supported customers over chat while designing brand merchandise, handled US reservations and sales as an
              Operations Customer Expert, and now work as a Business Development Representative and Web Designer,
              finding and nurturing clients and then designing the websites that represent them.
            </p>
            <p>
              That mix means I can talk with a client about their goals, design the experience, and care about how
              every customer is treated along the way.
            </p>
          </div>

          {/* Strengths */}
          <div className="mt-12">
            <h3 data-reveal className="eyebrow mb-3 text-forest/70">
              Core strengths
            </h3>
            <ol className="border-t border-forest/15">
              {coreSkills.map((s, i) => (
                <li
                  key={s}
                  data-reveal
                  style={delay(i * 60)}
                  className="group flex items-baseline gap-6 border-b border-forest/15 py-3"
                >
                  <span className="w-6 text-xs tabular-nums text-forest/70">0{i + 1}</span>
                  <span className="display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-none transition-[color,transform] duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-2 group-hover:text-sage-deep">
                    {s}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Education */}
          <div className="mt-12">
            <h3 data-reveal className="eyebrow mb-4 text-forest/70">
              Education
            </h3>
            <dl className="grid gap-6 sm:grid-cols-2">
              {education.map((e, i) => (
                <div key={e.title} data-reveal style={delay(i * 80)}>
                  <dt className="text-sm tabular-nums text-sage-deep">{e.period}</dt>
                  <dd className="mt-2 text-lg leading-snug font-semibold text-forest">{e.title}</dd>
                  <dd className="mt-1 text-[0.95rem] text-forest/70">{e.school}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
