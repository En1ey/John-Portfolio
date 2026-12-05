import { useEffect, useRef, useState } from 'react'
import { categoryLabels, projects, type Project } from '../data/projects'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Close, Plus } from './Icons'
import { imageMeta } from '../lib/images'
import { Picture } from './Picture'
import { ProjectFrame } from './ProjectFrame'

type Props = { project: Project | null; onClose: () => void }

export function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (project && !d.open) d.showModal()
    if (!project && d.open) d.close()
    setIndex(0)
    setLightbox(false)
    scrollRef.current?.scrollTo({ top: 0 })
  }, [project])

  if (!project) return <dialog ref={ref} className="hidden" aria-hidden />

  const images = project.gallery
  const image = images[index]
  const go = (dir: number) => setIndex((i) => (i + dir + images.length) % images.length)
  const pos = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(pos + 1) % projects.length]

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      className="m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-paper p-0 text-forest sm:m-auto sm:h-[94dvh] sm:w-[min(1280px,94vw)] sm:rounded-[3px]"
    >
      <div ref={scrollRef} className="h-full overflow-y-auto overscroll-contain">
        {/* Sticky bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-forest/10 bg-paper/92 px-5 py-3.5 backdrop-blur sm:px-10">
          <p className="eyebrow truncate text-forest/70">
            {categoryLabels[project.category]} <span className="mx-2 opacity-50">/</span> {project.title}
          </p>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-forest/20 transition-colors hover:bg-forest hover:text-cream"
            aria-label="Close project"
            autoFocus
          >
            <Close />
          </button>
        </div>

        <article className="px-5 pt-8 pb-12 sm:px-10 sm:pt-10">
          <header className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow text-sage-deep">{project.kicker}</p>
              <h2 id="project-dialog-title" className="display mt-4 text-[clamp(3rem,7vw,6.2rem)]">
                {project.title}
              </h2>
            </div>
            <p className="text-[1.08rem] leading-relaxed text-forest/80 lg:col-span-4">{project.summary}</p>
          </header>

          {/* Viewer */}
          <div className="mt-8 sm:mt-10">
            <div className="group relative">
              <button
                type="button"
                onClick={() => setLightbox(true)}
                className="block w-full cursor-zoom-in"
                aria-label={`Enlarge image: ${image.alt}`}
              >
                <ProjectFrame
                  key={image.name}
                  image={image}
                  priority
                  contain
                  sizes="(min-width: 1280px) 1200px, 94vw"
                  aspectClass="h-[min(70vh,760px)] min-h-[260px]"
                  className="rounded-[2px]"
                />
              </button>
              <span className="pointer-events-none absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-forest/85 px-3 py-1.5 text-xs font-semibold text-cream opacity-0 transition-opacity group-hover:opacity-100">
                <Plus width={14} height={14} /> Enlarge
              </span>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-forest shadow-md transition-colors hover:bg-forest hover:text-cream"
                  >
                    <ChevronLeft />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-forest shadow-md transition-colors hover:bg-forest hover:text-cream"
                  >
                    <ChevronRight />
                  </button>
                </>
              )}
            </div>
            <div className="mt-3 flex items-center justify-between gap-4 text-sm text-forest/70">
              <p>{image.alt}</p>
              {images.length > 1 && (
                <p className="shrink-0 tabular-nums">
                  {index + 1} / {images.length}
                </p>
              )}
            </div>

            {images.length > 1 && (
              <ul className="mt-5 flex gap-3 overflow-x-auto pb-2" aria-label="Project images">
                {images.map((img, i) => (
                  <li key={img.name} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-label={`Show image ${i + 1}: ${img.alt}`}
                      aria-current={i === index ? 'true' : undefined}
                      className={`block overflow-hidden rounded-[2px] outline-offset-2 transition-opacity ${
                        i === index ? 'opacity-100 ring-2 ring-forest' : 'opacity-55 hover:opacity-100'
                      }`}
                    >
                      <ProjectFrame image={img} sizes="160px" aspectClass="aspect-[4/3]" className="w-28 sm:w-36" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Details */}
          <div className="mt-10 grid gap-10 border-t border-forest/15 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="eyebrow mb-5 text-forest/70">Highlights</h3>
              <ul className="space-y-4">
                {project.details.map((d) => (
                  <li key={d} className="flex gap-4 text-[1.04rem] leading-relaxed text-forest/85">
                    <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-sage-deep" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <dl className="grid content-start gap-6 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
              <Meta label="Category" value={categoryLabels[project.category]} />
              {project.role && <Meta label="My role" value={project.role} />}
              {project.tools && <Meta label="Tools" value={project.tools.join(', ')} />}
              {project.context && <Meta label="Context" value={project.context} />}
              {project.link && (
                <div>
                  <dt className="eyebrow text-forest/70">Live</dt>
                  <dd className="mt-1.5">
                    <a href={project.link.href} target="_blank" rel="noreferrer" className="link-u inline-flex items-center gap-1 font-semibold">
                      {project.link.label} <ArrowUpRight width={16} height={16} />
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <a
            href={`#work/${next.slug}`}
            className="group mt-12 flex items-center justify-between gap-6 border-t border-forest/15 pt-6"
          >
            <span>
              <span className="eyebrow block text-forest/70">Next project</span>
              <span className="display mt-2 block text-[clamp(2.2rem,4vw,3.4rem)] transition-colors group-hover:text-sage-deep">
                {next.title}
              </span>
            </span>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-forest/25 transition-[background-color,color,transform] duration-500 group-hover:translate-x-1 group-hover:bg-forest group-hover:text-cream">
              <ArrowRight />
            </span>
          </a>
        </article>
      </div>

      {lightbox && (
        <Lightbox project={project} index={index} onIndex={setIndex} onClose={() => setLightbox(false)} />
      )}
    </dialog>
  )
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="eyebrow text-forest/70">{label}</dt>
      <dd className="mt-1.5 text-[1.02rem] font-medium">{value}</dd>
    </div>
  )
}

function Lightbox({
  project,
  index,
  onIndex,
  onClose,
}: {
  project: Project
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [actual, setActual] = useState(false)
  const images = project.gallery
  const image = images[index]
  const meta = imageMeta(image.name)
  const go = (dir: number) => {
    setActual(false)
    onIndex((index + dir + images.length) % images.length)
  }

  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={`${project.title}: image viewer`}
      onClose={(e) => {
        e.stopPropagation()
        onClose()
      }}
      onKeyDown={(e) => {
        if (images.length < 2) return
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-[#111712] p-0 text-cream"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <p className="truncate text-sm text-cream/70">
            {image.alt} {images.length > 1 && <span className="ml-2 tabular-nums">· {index + 1}/{images.length}</span>}
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => setActual((a) => !a)}
              className="rounded-full border border-cream/25 px-4 py-2 text-xs font-semibold transition-colors hover:bg-cream hover:text-forest"
            >
              {actual ? 'Fit to screen' : `Actual size (${meta.w}×${meta.h})`}
            </button>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close image viewer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-forest"
            >
              <Close width={18} height={18} />
            </button>
          </div>
        </div>
        <div className={`relative flex-1 ${actual ? 'overflow-auto' : 'flex items-center justify-center overflow-hidden px-4 pb-6 sm:px-16'}`}>
          <Picture
            key={image.name}
            name={image.name}
            alt={image.alt}
            sizes={actual ? `${meta.w}px` : '100vw'}
            className={actual ? 'block w-max' : 'flex h-full w-full items-center justify-center'}
            imgClassName={actual ? 'max-w-none' : 'max-h-full max-w-full object-contain'}
            imgStyle={actual ? { width: meta.w, height: meta.h } : { maxHeight: `min(100%, ${meta.h * 1.5}px)` }}
          />
          {images.length > 1 && !actual && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous image"
                className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream hover:text-forest sm:left-4"
              >
                <ChevronLeft />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next image"
                className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 transition-colors hover:bg-cream hover:text-forest sm:right-4"
              >
                <ChevronRight />
              </button>
            </>
          )}
        </div>
      </div>
    </dialog>
  )
}
