import Image from 'next/image'
import Link from 'next/link'

import { FilmCardMenu } from '@/components/FilmCardMenu'
import { FilmRating } from '@/components/FilmRating'
import { resolveMedia } from '@/lib/media'
import { cn } from '@/lib/utils'
import type { Movie } from '@/payload-types'

const NOTCH = '8px'
const topShape = `polygon(0 0, 100% 0, 100% calc(100% - ${NOTCH}), calc(100% - ${NOTCH}) 100%, ${NOTCH} 100%, 0 calc(100% - ${NOTCH}))`
const bottomShape = `polygon(${NOTCH} 0, calc(100% - ${NOTCH}) 0, 100% ${NOTCH}, 100% 100%, 0 100%, 0 ${NOTCH})`

type FilmCardProps = {
  film: Movie
  active?: boolean
  priority?: boolean
  wrapTitle?: boolean
}

export function FilmCard({ film, active = false, priority = false, wrapTitle = false }: FilmCardProps) {
  const still = resolveMedia(film.still)
  const href = `/films/${film.slug}`
  const genre = film.genre && typeof film.genre === 'object' ? film.genre.name : null

  return (
    <article
      data-active={active || undefined}
      className="group/card relative flex h-full flex-col gap-1 text-ink"
    >
      <Panel shape={topShape} className="flex-1">
        <div className="flex flex-col gap-4 p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className={cn(wrapTitle ? 'line-clamp-2 md:truncate' : 'truncate', 'font-serif text-[26px] leading-8 group-data-active/card:text-paper group-hover/card:text-paper group-focus-within/card:text-paper')}>
              <Link href={href} className="outline-none after:absolute after:inset-0 after:z-0 after:content-['']">
                {film.title}
              </Link>
            </h3>
            <FilmRating film={film} size={14} className="mt-[9px] gap-0.5 group-data-active/card:hidden group-hover/card:hidden group-focus-within/card:hidden" />
            <FilmRating film={film} size={14} tone="inverse" className="mt-[9px] hidden gap-0.5 group-data-active/card:flex group-hover/card:flex group-focus-within/card:flex" />
          </div>
          <div className="border border-line bg-frame p-2 group-data-active/card:border-paper/30 group-data-active/card:bg-[rgba(100,13,10,0.2)] group-hover/card:border-paper/30 group-hover/card:bg-[rgba(100,13,10,0.2)] group-focus-within/card:border-paper/30 group-focus-within/card:bg-[rgba(100,13,10,0.2)]">
            <div className="relative aspect-[4/3] overflow-hidden">
              {still && (
                <Image
                  src={still.src}
                  alt={still.alt}
                  fill
                  priority={priority}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
                />
              )}
            </div>
          </div>
        </div>
      </Panel>

      <Panel shape={bottomShape}>
        <div className="flex items-center justify-between gap-3 px-4 py-4">
          <div className="flex min-w-0 flex-col gap-1">
            <p className="text-sm leading-5 text-muted group-data-active/card:text-paper group-hover/card:text-paper group-focus-within/card:text-paper">
              {[film.releaseYear, genre].filter(Boolean).join(' · ')}
              {film.runtime && (
                <span className="hidden group-data-active/card:inline group-hover/card:inline group-focus-within/card:inline">
                  {` · ${film.runtime} min`}
                </span>
              )}
            </p>
            <Link href={href} tabIndex={-1} aria-hidden="true" className="block text-[13px] leading-[18px] font-medium tracking-[0.1px]">
              <span className="group-data-active/card:hidden group-hover/card:hidden group-focus-within/card:hidden">
                {film.editorNote ? 'View note' : 'Read review'}
              </span>
              <span className="hidden text-paper underline underline-offset-2 group-data-active/card:inline group-hover/card:inline group-focus-within/card:inline">
                Read review
              </span>
            </Link>
          </div>
          <FilmCardMenu title={film.title} href={href} note={film.editorNote} />
        </div>
      </Panel>
    </article>
  )
}

function Panel({ shape, className, children }: { shape: string; className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        'bg-line p-px transition-colors group-data-active/card:bg-accent group-hover/card:bg-accent group-focus-within/card:bg-accent',
        className,
      )}
      style={{ clipPath: shape }}
    >
      <div
        className="h-full bg-paper transition-colors group-data-active/card:bg-accent group-hover/card:bg-accent group-focus-within/card:bg-accent"
        style={{ clipPath: shape }}
      >
        {children}
      </div>
    </div>
  )
}
