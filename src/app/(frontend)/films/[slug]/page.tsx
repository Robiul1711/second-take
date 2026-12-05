import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { FilmMeta } from '@/components/FilmMeta'
import { ReviewsPanel } from '@/components/ReviewsPanel'
import { Button } from '@/components/ui/button'
import { resolveMedia } from '@/lib/media'
import { getPayloadClient } from '@/lib/payload'
import { getFilmBySlug, getReviewsForFilm } from '@/lib/queries'

type FilmPageProps = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'movies',
    pagination: false,
    depth: 0,
    select: { slug: true },
  })
  return docs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: FilmPageProps): Promise<Metadata> {
  const { slug } = await params
  const film = await getFilmBySlug(slug)
  if (!film) return {}

  const still = resolveMedia(film.still)
  return {
    title: film.title,
    description: film.synopsis,
    openGraph: {
      title: film.title,
      description: film.synopsis,
      images: still ? [{ url: still.src, alt: still.alt }] : undefined,
    },
  }
}

export default async function FilmPage({ params }: FilmPageProps) {
  const { slug } = await params
  const film = await getFilmBySlug(slug)
  if (!film) notFound()

  const reviews = await getReviewsForFilm(film.id)
  const still = resolveMedia(film.still)

  return (
    <div className="mx-auto flex max-w-page flex-col gap-6 px-6 pt-8 pb-16 md:gap-12 md:px-12 md:pt-12">
      <Button asChild variant="outline" className="w-fit">
        <Link href="/#films">
          <svg aria-hidden="true" viewBox="0 0 14 14" className="size-[14px] fill-muted">
            <path d="M4.565 5.25 7.83 8.517 7 9.333 2.333 4.667 7 0l.83.817L4.566 4.083h7.1V5.25h-7.1Z" transform="translate(0 2.333)" />
          </svg>
          Back to films
        </Link>
      </Button>

      <section aria-labelledby="film-title" className="grid gap-6 md:grid-cols-12 md:grid-rows-[auto_auto_1fr] md:gap-x-12 md:gap-y-4">
        <div className="flex flex-col gap-4 md:col-span-5">
          <h1
            id="film-title"
            className="font-serif text-[40px] leading-[44px] tracking-[-0.5px] md:max-w-[300px] md:text-[64px] md:leading-[68px]"
          >
            {film.title}
          </h1>
          <FilmMeta movie={film} showRuntime />
        </div>

        {still && (
          <figure className="overflow-hidden border border-line bg-frame p-px md:col-span-7 md:col-start-6 md:row-span-3 md:row-start-1">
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

        <p className="text-[17px] leading-[27px] md:col-span-5 md:max-w-[352px]">{film.synopsis}</p>
      </section>

      <ReviewsPanel film={film} reviews={reviews} />
    </div>
  )
}
