import type { Where } from 'payload'

import { sortOptions, type FilmFilters } from '@/lib/filters'
import { getPayloadClient } from '@/lib/payload'

export async function getPageBySlug(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })
  return docs[0] ?? null
}

export async function getFilterOptions() {
  const payload = await getPayloadClient()
  const [genres, movies] = await Promise.all([
    payload.find({ collection: 'genres', sort: 'name', pagination: false, depth: 0 }),
    payload.find({
      collection: 'movies',
      pagination: false,
      depth: 0,
      select: { releaseYear: true },
    }),
  ])

  const years = [...new Set(movies.docs.map((movie) => movie.releaseYear))].sort((a, b) => b - a)

  return {
    genres: genres.docs.map((genre) => ({ value: genre.slug, label: genre.name })),
    years,
  }
}

export async function getFilms(filters: FilmFilters, limit: number) {
  const payload = await getPayloadClient()
  const conditions: Where[] = []

  if (filters.genre) conditions.push({ 'genre.slug': { equals: filters.genre } })
  if (filters.year) conditions.push({ releaseYear: { equals: filters.year } })

  const sort = sortOptions.find((option) => option.value === filters.sort)?.sort ?? ['-ratingSort']

  return payload.find({
    collection: 'movies',
    where: conditions.length ? { and: conditions } : undefined,
    sort: [...sort],
    page: filters.page,
    limit,
    depth: 1,
  })
}

export async function getFilmBySlug(slug: string) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'movies',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
}

export async function getReviewsForFilm(movieId: number) {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'reviews',
    where: { movie: { equals: movieId } },
    sort: '-publishedAt',
    pagination: false,
    depth: 1,
  })
  return docs
}
