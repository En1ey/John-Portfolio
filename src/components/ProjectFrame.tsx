import type { ProjectImage } from '../data/projects'
import { imageMeta } from '../lib/images'
import { Picture } from './Picture'

const backdropClass = {
  sage: 'bg-sage',
  dark: 'bg-forest-3',
  light: 'bg-paper-2',
} as const

type Props = {
  image: ProjectImage
  sizes: string
  /** Tailwind aspect class for the frame, e.g. "aspect-[4/3]". Omit to use the image's own ratio. */
  aspectClass?: string
  className?: string
  zoomOnHover?: boolean
  priority?: boolean
  /** Always show the whole image (used by the project viewer). */
  contain?: boolean
}

/**
 * Presents a project image. Full-bleed images are cropped from the top-left (screenshots read from there);
 * images with a backdrop are shown whole and never enlarged beyond their native pixel size,
 * so low-resolution originals stay sharp instead of being stretched.
 */
export function ProjectFrame({ image, sizes, aspectClass, className = '', zoomOnHover, priority, contain }: Props) {
  const meta = imageMeta(image.name)
  const hover = zoomOnHover
    ? 'transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] group-hover:scale-[1.035]'
    : ''

  const backdrop = image.backdrop ?? (contain ? 'light' : undefined)

  if (backdrop) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden p-[6%] ${backdropClass[backdrop]} ${aspectClass ?? ''} ${className}`}
      >
        <Picture
          name={image.name}
          alt={image.alt}
          sizes={sizes}
          priority={priority}
          className="flex h-full w-full items-center justify-center"
          imgClassName={`h-auto max-h-full w-auto max-w-full object-contain ${hover}`}
          imgStyle={{ maxWidth: `min(100%, ${meta.w}px)`, maxHeight: `min(100%, ${meta.h}px)` }}
        />
      </div>
    )
  }

  return (
    <div className={`relative overflow-hidden bg-forest-3 ${aspectClass ?? ''} ${className}`}>
      <Picture
        name={image.name}
        alt={image.alt}
        sizes={sizes}
        priority={priority}
        className="block h-full w-full"
        imgClassName={`h-full w-full object-cover object-left-top ${hover}`}
      />
    </div>
  )
}
