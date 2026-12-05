import config from '@payload-config'
import path from 'path'
import { getPayload, type CollectionSlug } from 'payload'
import { fileURLToPath } from 'url'

import { critics, genres, movies, stills } from './data'
import { richText } from './richText'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@secondtake.dev'
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'secondtake'

const context = { disableRevalidate: true }

async function seed() {
  const payload = await getPayload({ config })
  const log = (message: string) => payload.logger.info(`[seed] ${message}`)

  const wipe: CollectionSlug[] = ['pages', 'reviews', 'movies', 'critics', 'genres', 'media']
  for (const collection of wipe) {
    await payload.delete({ collection, where: { id: { exists: true } }, context })
  }
  log('Cleared existing content')

  const existingAdmin = await payload.find({
    collection: 'users',
    where: { email: { equals: ADMIN_EMAIL } },
    limit: 1,
  })
  if (existingAdmin.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
    })
    log(`Created admin user ${ADMIN_EMAIL}`)
  }

  const genreIds = new Map<string, number>()
  for (const name of genres) {
    const doc = await payload.create({ collection: 'genres', data: { name, slug: '' }, context })
    genreIds.set(name, doc.id)
  }

  const criticIds = new Map<string, number>()
  for (const name of critics) {
    const doc = await payload.create({ collection: 'critics', data: { name }, context })
    criticIds.set(name, doc.id)
  }

  const mediaIds = new Map<string, number>()
  for (const [key, still] of Object.entries(stills)) {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: still.alt },
      filePath: path.resolve(dirname, 'images', still.file),
      context,
    })
    mediaIds.set(key, doc.id)
  }
  log(`Created ${genres.length} genres, ${critics.length} critics, ${mediaIds.size} images`)

  const movieIds = new Map<string, number>()
  let reviewCount = 0
  for (const [index, movie] of movies.entries()) {
    const doc = await payload.create({
      collection: 'movies',
      data: {
        title: movie.title,
        slug: '',
        releaseYear: movie.releaseYear,
        genre: genreIds.get(movie.genre)!,
        runtime: movie.runtime,
        synopsis: movie.synopsis,
        editorNote: movie.editorNote,
        still: mediaIds.get(movie.still)!,
      },
      context,
    })
    movieIds.set(movie.title, doc.id)

    for (const [reviewIndex, review] of movie.reviews.entries()) {
      const publishedAt = new Date(Date.UTC(movie.releaseYear, 10 - (index % 10), 1 + reviewIndex * 3))
      await payload.create({
        collection: 'reviews',
        data: {
          movie: doc.id,
          critic: criticIds.get(review.critic)!,
          headline: review.headline,
          body: richText(review.body),
          spoilers: review.spoilers ? richText(review.spoilers) : undefined,
          scores: review.scores,
          publishedAt: publishedAt.toISOString(),
        },
        context,
      })
      reviewCount++
    }
  }
  log(`Created ${movies.length} films and ${reviewCount} reviews`)

  await payload.create({
    collection: 'pages',
    data: {
      title: 'Home',
      slug: 'home',
      layout: [
        {
          blockType: 'featuredHero',
          eyebrow: 'Editor’s pick',
          movie: movieIds.get('The Quiet Harbor')!,
          ctaLabel: 'Read reviews',
        },
        {
          blockType: 'filmDirectory',
          heading: 'Discover films',
          layout: 'grid',
          perPage: 6,
          limit: 8,
          showFilters: true,
        },
      ],
    },
    context,
  })

  await payload.updateGlobal({
    slug: 'header',
    data: { navItems: [{ label: 'Films', href: '/#films' }] },
    context,
  })
  log('Created home page and header navigation')

  log(`Done. Sign in at /admin with ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`)
}

try {
  await seed()
  process.exit(0)
} catch (error) {
  console.error(error)
  process.exit(1)
}
