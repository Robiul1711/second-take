import type { PayloadRequest } from 'payload'

type RelationValue = number | string | { id: number | string } | null | undefined

export const toId = (value: RelationValue) => (value && typeof value === 'object' ? value.id : value)

export async function updateMovieRating(movie: RelationValue, req: PayloadRequest) {
  const movieId = toId(movie)
  if (movieId === null || movieId === undefined) return

  const { docs } = await req.payload.find({
    collection: 'reviews',
    where: {
      and: [{ movie: { equals: movieId } }, { 'scores.overall': { exists: true } }],
    },
    depth: 0,
    pagination: false,
    req,
  })

  const scores = docs
    .map((review) => review.scores?.overall)
    .filter((score): score is number => typeof score === 'number')

  const averageRating = scores.length
    ? Math.round((scores.reduce((sum, score) => sum + score, 0) / scores.length) * 100) / 100
    : null

  await req.payload.update({
    collection: 'movies',
    id: movieId,
    data: { averageRating, ratingSort: averageRating ?? -1, scoredReviewCount: scores.length },
    req,
  })
}
