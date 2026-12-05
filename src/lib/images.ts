import manifest from '../data/images.generated.json'

export type ImageName = keyof typeof manifest

/** Intrinsic size and available rendition widths, from scripts/optimize-images.mjs. */
export const imageMeta = (name: ImageName) => manifest[name]
