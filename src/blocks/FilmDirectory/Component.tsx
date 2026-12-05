import { Suspense } from 'react'

import { FilmFilters } from '@/components/FilmFilters'
import { FilmGrid } from '@/components/FilmGrid'
import { FilmList } from '@/components/FilmList'
import { Pagination } from '@/components/Pagination'
import { filmsHref, type FilmFilters as Filters } from '@/lib/filters'
import { getFilms, getFilterOptions } from '@/lib/queries'
import type { FilmDirectoryBlock } from '@/payload-types'

type FilmDirectoryProps = FilmDirectoryBlock & { filters: Filters }

export async function FilmDirectory({ heading, layout, perPage, limit, showFilters, filters }: FilmDirectoryProps) {
  const isPaginated = layout === 'grid'
  const pageSize = (isPaginated ? perPage : limit) || 6
  const [films, options] = await Promise.all([
    getFilms({ ...filters, page: isPaginated ? filters.page : 1 }, pageSize),
    showFilters ? getFilterOptions() : null,
  ])

  return (
    <section id="films" aria-labelledby="films-heading" className="flex scroll-mt-6 flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="films-heading" className="font-serif text-[32px] leading-[38px] md:text-4xl md:leading-[42px]">
          {heading || 'Discover films'}
        </h2>
        {options && (
          <Suspense>
            <FilmFilters filters={filters} genres={options.genres} years={options.years} />
          </Suspense>
        )}
      </div>

      {films.docs.length === 0 ? (
        <p className="border-y border-line py-12 text-center text-muted">No films match these filters.</p>
      ) : layout === 'grid' ? (
        <>
          <FilmGrid films={films.docs} />
          <Pagination
            page={films.page ?? 1}
            totalPages={films.totalPages}
            totalDocs={films.totalDocs}
            pageSize={pageSize}
            hrefForPage={(page) => filmsHref(filters, page)}
          />
        </>
      ) : (
        <FilmList films={films.docs} />
      )}
    </section>
  )
}
