import type { Media } from '@/payload-types'

export function resolveMedia(media: number | Media | null | undefined) {
  if (!media || typeof media === 'number' || !media.url) return null
  return {
    src: media.url,
    alt: media.alt,
    width: media.width ?? undefined,
    height: media.height ?? undefined,
  }
}
