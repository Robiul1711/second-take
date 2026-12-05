import { StarRating } from '@/components/StarRating'
import type { Movie } from '@/payload-types'
import { cn } from '@/lib/utils'

type FilmRatingProps = {
  film: Pick<Movie, 'averageRating'>
  size?: number
  tone?: 'accent' | 'inverse'
  className?: string
}

export function FilmRating({ film, size, tone, className }: FilmRatingProps) {
  if (typeof film.averageRating !== 'number') {
    return (
      <span className={cn('shrink-0 text-sm leading-5 text-muted', tone === 'inverse' && 'text-paper/80', className)}>
        Unrated
      </span>
    )
  }
  return <StarRating value={film.averageRating} size={size} tone={tone} className={cn('shrink-0', className)} />
}
