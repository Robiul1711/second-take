import { FilmCard } from '@/components/FilmCard'
import type { Movie } from '@/payload-types'

export function FilmGrid({ films }: { films: Movie[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {films.map((film, index) => (
        <li key={film.id}>
          <FilmCard film={film} priority={index < 3} />
        </li>
      ))}
    </ul>
  )
}
