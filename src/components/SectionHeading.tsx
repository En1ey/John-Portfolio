import type { ReactNode } from 'react'
import { delay } from '../lib/style'

type Props = {
  index: string
  label: string
  children: ReactNode
  id?: string
  className?: string
  tone?: 'dark' | 'light' | 'sage'
}

/** Section label + oversized condensed title: the typographic signature from the Canva deck. */
export function SectionHeading({ index, label, children, id, className = '', tone = 'dark' }: Props) {
  const muted = tone === 'light' ? 'text-cream/70' : tone === 'sage' ? 'text-forest' : 'text-forest/70'
  return (
    <div className={className}>
      <p data-reveal className={`eyebrow mb-4 flex items-center gap-2.5 ${muted}`}>
        <span className="tabular-nums">{index}</span>
        <span>{label}</span>
      </p>
      <h2 id={id} data-reveal className="display text-[clamp(3.2rem,7.5vw,7rem)]" style={delay(80)}>
        {children}
      </h2>
    </div>
  )
}
