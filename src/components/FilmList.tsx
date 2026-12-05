import Image from 'next/image'
import Link from 'next/link'

import { FilmMeta } from '@/components/FilmMeta'
import { FilmRating } from '@/components/FilmRating'
import { resolveMedia } from '@/lib/media'
import type { Movie } from '@/payload-types'

export function FilmList({ films }: { films: Movie[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {films.map((film) => {
        const still = resolveMedia(film.still)
        return (
          <li key={film.id}>
            <Link
              href={`/films/${film.slug}`}
              className="group -mx-2 flex items-center justify-between gap-4 rounded-[4px] px-2 py-4 transition-colors hover:bg-paper"
            >
              <span className="flex min-w-0 items-center gap-4 md:gap-6">
                <span className="relative h-11 w-[72px] shrink-0 overflow-hidden border border-line bg-frame md:h-14 md:w-[88px]">
                  {still && <Image src={still.src} alt="" fill sizes="88px" className="object-cover" />}
                </span>
                <span className="flex min-w-0 flex-col gap-1">
                  <span className="text-lg leading-6 font-medium group-hover:text-accent md:font-serif md:text-[26px] md:leading-8 md:font-normal">
                    {film.title}
                  </span>
                  <FilmMeta movie={film} />
                </span>
              </span>
              <FilmRating film={film} />
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
