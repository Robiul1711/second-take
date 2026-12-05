'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useTransition } from 'react'

import { sortOptions, type FilmFilters as Filters } from '@/lib/filters'
import { cn } from '@/lib/utils'

type FilmFiltersProps = {
  filters: Filters
  genres: { value: string; label: string }[]
  years: number[]
}

export function FilmFilters({ filters, genres, years }: FilmFiltersProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const update = (key: 'genre' | 'year' | 'sort', value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const isDefault = value === '' || (key === 'sort' && value === 'rating')
    if (isDefault) params.delete(key)
    else params.set(key, value)
    params.delete('page')

    const query = params.toString()
    startTransition(() => {
      router.push(`${pathname}${query ? `?${query}` : ''}#films`, { scroll: false })
    })
  }

  return (
    <form
      action={pathname}
      className={cn(
        'grid w-full grid-cols-2 gap-x-2 gap-y-3 transition-opacity sm:flex sm:w-auto sm:items-end sm:gap-4',
        isPending && 'opacity-60',
      )}
      aria-busy={isPending}
      onSubmit={(event) => event.preventDefault()}
    >
      <Select label="Genre" name="genre" value={filters.genre ?? ''} onChange={(value) => update('genre', value)}>
        <option value="">All genres</option>
        {genres.map((genre) => (
          <option key={genre.value} value={genre.value}>
            {genre.label}
          </option>
        ))}
      </Select>
      <Select
        label="Release year"
        name="year"
        value={filters.year ? String(filters.year) : ''}
        onChange={(value) => update('year', value)}
      >
        <option value="">All years</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </Select>
      <Select
        label="Sort"
        name="sort"
        value={filters.sort}
        onChange={(value) => update('sort', value)}
        className="col-span-2"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </form>
  )
}

type SelectProps = {
  label: string
  name: string
  value: string
  onChange: (value: string) => void
  className?: string
  children: React.ReactNode
}

function Select({ label, name, value, onChange, className, children }: SelectProps) {
  return (
    <label className={cn('flex flex-col gap-1 sm:min-w-40', className)}>
      <span className="text-[13px] leading-[18px] font-medium tracking-[0.1px] text-muted">{label}</span>
      <span className="relative">
        <select
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full cursor-pointer appearance-none rounded-[4px] border border-line bg-paper py-3 pr-10 pl-4 text-sm leading-5 text-ink hover:border-muted"
        >
          {children}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 21 21"
          className="pointer-events-none absolute top-1/2 right-3 size-[21px] -translate-y-1/2 fill-none stroke-muted"
        >
          <path d="M6.3 8.4 10.5 12.6l4.2-4.2" strokeWidth={1.575} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  )
}
