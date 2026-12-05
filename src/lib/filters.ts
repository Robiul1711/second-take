export const sortOptions = [
  { value: 'rating', label: 'Highest rated', sort: ['-ratingSort', 'title'] },
  { value: 'newest', label: 'Newest', sort: ['-releaseYear', 'title'] },
  { value: 'oldest', label: 'Oldest', sort: ['releaseYear', 'title'] },
  { value: 'title', label: 'Title A–Z', sort: ['title'] },
] as const

export type SortValue = (typeof sortOptions)[number]['value']

export type FilmFilters = {
  genre?: string
  year?: number
  sort: SortValue
  page: number
}

type SearchParams = Record<string, string | string[] | undefined>

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value)

export function parseFilters(params: SearchParams): FilmFilters {
  const genre = first(params.genre) || undefined
  const year = Number(first(params.year))
  const sort = first(params.sort)
  const page = Number(first(params.page))

  return {
    genre,
    year: Number.isInteger(year) && year > 0 ? year : undefined,
    sort: sortOptions.some((option) => option.value === sort) ? (sort as SortValue) : 'rating',
    page: Number.isInteger(page) && page > 1 ? page : 1,
  }
}

export function filmsHref(filters: FilmFilters, page: number) {
  const params = new URLSearchParams()
  if (filters.genre) params.set('genre', filters.genre)
  if (filters.year) params.set('year', String(filters.year))
  if (filters.sort !== 'rating') params.set('sort', filters.sort)
  if (page > 1) params.set('page', String(page))
  const query = params.toString()
  return `/${query ? `?${query}` : ''}#films`
}
