import type { CSSProperties } from 'react'

/** Inline style that sets the animation / reveal delay custom properties. */
export const delay = (ms: number): CSSProperties =>
  ({ '--d': `${ms}ms`, '--reveal-delay': `${ms}ms` }) as CSSProperties
