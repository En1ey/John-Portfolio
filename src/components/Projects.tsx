import { useMemo, useState } from 'react'
import { categoryLabels, projects, type Category, type Project } from '../data/projects'
import { delay } from '../lib/style'
import { ArrowUpRight } from './Icons'
import { ProjectFrame } from './ProjectFrame'
import { SectionHeading } from './SectionHeading'

/** Display order for "All": mixes disciplines so the grid never shows five websites in a row. */
const allOrder = [
  'michelle-barratt-psychology',
  'kioscorp-inventory-system',
  'aguasol-merchandise',
  'cookingina',
  'jcj-tax-accounting',
  'golden-nest-realty',
  'ecotechrecycle',
  'apparel-headwear',
  'indigenous-people-of-luzon',
  'cj-car-rentals',
  'redeemed-christian-psychology',
  'brat-album-presentation',
]

type Filter = 'all' | Category
const filters: Filter[] = ['all', 'web', 'uiux', 'merch', 'editorial']

/** Repeating editorial rhythm: one full-width feature, then asymmetric pairs. */
const rhythm = [12, 7, 5, 5, 7] as const

function layoutFor(count: number) {
  const spans: number[] = Array.from({ length: count }, (_, i) => rhythm[i % rhythm.length])
  // If the list ends on the first item of a pair, let it span the full row instead of sitting alone.
  const last = (count - 1) % rhythm.length
  if (count > 0 && (last === 1 || last === 3)) spans[count - 1] = 12
  return spans
}

const frameFor: Record<number, { aspect: string; sizes: string }> = {
  12: { aspect: 'aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/7]', sizes: '(min-width: 1440px) 1340px, 94vw' },
  7: { aspect: 'aspect-[4/3]', sizes: '(min-width: 768px) 56vw, 94vw' },
  5: { aspect: 'aspect-[4/3] md:aspect-square', sizes: '(min-width: 768px) 40vw, 94vw' },
}

function ProjectCard({ project, span, index }: { project: Project; span: number; index: number }) {
  const frame = frameFor[span]
  const colClass = span === 12 ? 'md:col-span-12' : span === 7 ? 'md:col-span-7' : 'md:col-span-5'
  return (
    <li data-reveal style={delay((index % 2) * 90)} className={`col-span-12 ${colClass} ${span === 5 ? 'md:mt-10' : ''}`}>
      <a href={`#work/${project.slug}`} className="group block" aria-label={`View project details: ${project.title}`}>
        <div className="relative">
          <ProjectFrame image={project.cover} sizes={frame.sizes} aspectClass={frame.aspect} zoomOnHover className="rounded-[2px]" />
          <span className="absolute right-4 bottom-4 flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-semibold text-forest opacity-0 shadow-lg transition-[opacity,translate] duration-500 ease-[var(--ease-out-soft)] group-hover:opacity-100 group-focus-visible:opacity-100 sm:translate-y-2 sm:group-hover:translate-y-0">
            View project <ArrowUpRight width={16} height={16} />
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-6">
          <div>
            <h3 className="display text-[clamp(1.9rem,2.8vw,2.6rem)] leading-[0.95] text-cream transition-colors group-hover:text-sage-soft">
              {project.title}
            </h3>
            <p className="mt-2 text-[0.95rem] text-cream/65">{project.kicker}</p>
          </div>
          <p className="eyebrow shrink-0 pt-2 text-sage-soft">{categoryLabels[project.category]}</p>
        </div>
      </a>
    </li>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')

  const list = useMemo(() => {
    const ordered = allOrder.map((slug) => projects.find((p) => p.slug === slug)!).filter(Boolean)
    return filter === 'all' ? ordered : ordered.filter((p) => p.category === filter)
  }, [filter])
  const spans = layoutFor(list.length)

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-forest pt-16 pb-16 text-cream sm:pt-20 lg:pt-24 lg:pb-20">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading index="04" label="Projects" id="projects-title" tone="light" className="lg:col-span-7">
            Sample <span className="text-sage-soft">works</span>
          </SectionHeading>
          <p data-reveal style={delay(120)} className="max-w-md text-[1.05rem] leading-relaxed text-cream/75 lg:col-span-5 lg:justify-self-end">
            Websites, product interfaces, merchandise and editorial pieces. Select any project to see the full set of
            screens and details.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          data-reveal
          className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {filters.map((f) => {
            const active = f === filter
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  active ? 'border-cream bg-cream text-forest' : 'border-cream/25 text-cream/80 hover:border-cream/60 hover:text-cream'
                }`}
              >
                {f === 'all' ? 'All work' : categoryLabels[f]}
                <sup className="ml-1.5 text-[0.65rem] tabular-nums opacity-60">{counts[f]}</sup>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {list.length} projects
        </p>

        <ul key={filter} className="mt-10 grid grid-cols-12 gap-x-6 gap-y-10 lg:gap-x-10 lg:gap-y-14">
          {list.map((p, i) => (
            <ProjectCard key={p.slug} project={p} span={spans[i]} index={i} />
          ))}
        </ul>
      </div>
    </section>
  )
}
