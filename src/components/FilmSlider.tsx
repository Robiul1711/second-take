'use client'

import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { useCallback, useEffect, useState } from 'react'

import { FilmCard } from '@/components/FilmCard'
import { cn } from '@/lib/utils'
import type { Movie } from '@/payload-types'

const AUTOPLAY_DELAY = 4000

export function FilmSlider({ films }: { films: Movie[] }) {
  const [reducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: films.length > 2, align: 'start' }, [
    Autoplay({
      delay: AUTOPLAY_DELAY,
      playOnInit: !reducedMotion,
      stopOnMouseEnter: true,
      stopOnInteraction: false,
      stopOnFocusIn: true,
    }),
  ])
  const [selected, setSelected] = useState(0)
  const [snaps, setSnaps] = useState<number[]>([])

  useEffect(() => {
    if (!emblaApi) return
    const sync = () => {
      setSelected(emblaApi.selectedScrollSnap())
      setSnaps(emblaApi.scrollSnapList())
    }
    sync()
    emblaApi.on('select', sync).on('reInit', sync)
    return () => {
      emblaApi.off('select', sync).off('reInit', sync)
    }
  }, [emblaApi])

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Films"
      className="flex flex-col gap-4 border-y border-line py-6"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') prev()
        if (event.key === 'ArrowRight') next()
      }}
    >
      <div className="flex items-center gap-4">
        <ArrowButton direction="prev" onClick={prev} className="hidden md:flex" />
        <div ref={emblaRef} className="-mr-6 min-w-0 flex-1 overflow-hidden md:mr-0">
          <ul className="flex touch-pan-y gap-6">
            {films.map((film, index) => (
              <li
                key={film.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${films.length}`}
                className="w-[260px] shrink-0 md:w-[340px]"
              >
                <FilmCard film={film} active={index === selected} priority={index < 3} wrapTitle />
              </li>
            ))}
          </ul>
        </div>
        <ArrowButton direction="next" onClick={next} className="hidden md:flex" />
      </div>

      <div className="flex items-center justify-between md:px-14">
        <div className="flex items-center gap-1">
          {snaps.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === selected}
              onClick={() => emblaApi?.scrollTo(index)}
              className="flex h-6 cursor-pointer items-center"
            >
              <span
                className={cn(
                  'block h-1 rounded-[2px] transition-all duration-300',
                  index === selected ? 'w-6 bg-accent' : 'w-2 bg-line hover:bg-muted',
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-1 md:hidden">
          <ArrowButton direction="prev" onClick={prev} />
          <ArrowButton direction="next" onClick={next} />
        </div>
      </div>
    </div>
  )
}

type ArrowButtonProps = {
  direction: 'prev' | 'next'
  onClick: () => void
  className?: string
}

function ArrowButton({ direction, onClick, className }: ArrowButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous film' : 'Next film'}
      className={cn(
        'flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border border-line bg-paper text-ink transition-colors hover:border-ink',
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 17 17" className={cn('size-[17px] fill-none stroke-current', direction === 'prev' && 'rotate-180')}>
        <path d="m6.5 4 4.5 4.5L6.5 13" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}
