import type { Movie } from '@/payload-types'
import { cn } from '@/lib/utils'

type FilmMetaProps = {
  movie: Pick<Movie, 'releaseYear' | 'genre' | 'runtime'>
  showRuntime?: boolean
  className?: string
}

export function FilmMeta({ movie, showRuntime = false, className }: FilmMetaProps) {
  const genre = movie.genre && typeof movie.genre === 'object' ? movie.genre.name : null
  const parts = [movie.releaseYear, genre, showRuntime && movie.runtime ? `${movie.runtime} min` : null]

  return (
    <p className={cn('text-sm leading-5 text-muted', className)}>
      {parts.filter(Boolean).join(' · ')}
    </p>
  )
}
