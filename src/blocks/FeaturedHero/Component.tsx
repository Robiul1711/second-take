import Image from 'next/image'
import Link from 'next/link'

import { FilmMeta } from '@/components/FilmMeta'
import { StarRating } from '@/components/StarRating'
import { Button } from '@/components/ui/button'
import { resolveMedia } from '@/lib/media'
import type { FeaturedHeroBlock } from '@/payload-types'

export function FeaturedHero({ eyebrow, movie, ctaLabel }: FeaturedHeroBlock) {
  if (!movie || typeof movie === 'number') return null
  const still = resolveMedia(movie.still)

  return (
    <section
      aria-labelledby="featured-title"
      className="grid gap-6 border-b border-line pb-12 md:grid-cols-12 md:grid-rows-[1fr_auto_auto_1fr] md:gap-x-12 md:gap-y-4"
    >
      <div className="flex flex-col gap-4 md:col-span-5 md:row-start-2">
        {eyebrow && (
          <p className="text-[13px] leading-[18px] font-medium tracking-[0.65px] text-accent uppercase">
            {eyebrow}
          </p>
        )}
        <h1
          id="featured-title"
          className="font-serif text-[40px] leading-[44px] tracking-[-0.5px] md:max-w-[300px] md:text-[64px] md:leading-[68px]"
        >
          {movie.title}
        </h1>
        <div className="flex flex-wrap items-center gap-4">
          <FilmMeta movie={movie} showRuntime />
          {typeof movie.averageRating === 'number' && (
            <>
              <span aria-hidden="true" className="text-line">
                |
              </span>
              <StarRating value={movie.averageRating} />
            </>
          )}
        </div>
      </div>

      {still && (
        <figure className="overflow-hidden border border-line bg-frame p-px md:col-span-7 md:col-start-6 md:row-span-4 md:row-start-1 md:self-center">
          <div className="relative aspect-[16/10]">
            <Image
              src={still.src}
              alt={still.alt}
              fill
              priority
              sizes="(min-width: 1200px) 640px, (min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </figure>
      )}

      <div className="flex flex-col gap-6 md:col-span-5 md:row-start-3">
        <p className="text-[17px] leading-[27px] md:max-w-[352px]">{movie.synopsis}</p>
        <Button asChild className="w-full md:w-fit">
          <Link href={`/films/${movie.slug}#reviews`}>{ctaLabel || 'Read reviews'}</Link>
        </Button>
      </div>
    </section>
  )
}
