import config from '@payload-config'
import { del, list } from '@vercel/blob'
import fs from 'fs/promises'
import path from 'path'
import { getPayload, type CollectionSlug, type Payload } from 'payload'
import { fileURLToPath } from 'url'

import { critics, genres, movies, stills } from './data'
import { richText } from './richText'

const dirname = path.dirname(fileURLToPath(import.meta.url))

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@secondtake.dev'
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'secondtake'

// A fresh object per call: Payload hooks write flags onto `req.context`, and a
// shared object would carry them into the next operation.
const context = () => ({ disableRevalidate: true })

/**
 * Content is cleared at the database level rather than through `payload.delete`.
 * The seed needs no delete hooks, and the storage plugin's delete hooks made later
 * uploads in the same run silently skip Blob. Stored files are removed directly.
 */
async function clearContent(payload: Payload) {
  const collections: CollectionSlug[] = ['pages', 'reviews', 'movies', 'critics', 'genres', 'media']
  for (const collection of collections) {
    await payload.db.deleteMany({ collection, where: { id: { exists: true } } })
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN
  if (token) {
    const { blobs } = await list({ token })
    if (blobs.length > 0) await del(blobs.map((blob) => blob.url), { token })
  } else {
    await fs.rm(path.resolve(dirname, '../../media'), { recursive: true, force: true })
  }
}

async function seed() {
  const payload = await getPayload({ config })
  const log = (message: string) => payload.logger.info(`[seed] ${message}`)

  await clearContent(payload)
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
    const doc = await payload.create({ collection: 'genres', data: { name, slug: '' }, context: context() })
    genreIds.set(name, doc.id)
  }

  const criticIds = new Map<string, number>()
  for (const name of critics) {
    const doc = await payload.create({ collection: 'critics', data: { name }, context: context() })
    criticIds.set(name, doc.id)
  }

  const mediaIds = new Map<string, number>()
  for (const [key, still] of Object.entries(stills)) {
    const doc = await payload.create({
      collection: 'media',
      data: { alt: still.alt },
      filePath: path.resolve(dirname, 'images', still.file),
      context: context(),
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
      context: context(),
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
        context: context(),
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
    context: context(),
  })

  await payload.updateGlobal({
    slug: 'header',
    data: { navItems: [{ label: 'Films', href: '/#films' }] },
    context: context(),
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
