import { ReviewArticle } from '@/components/ReviewArticle'
import { StarRating } from '@/components/StarRating'
import type { Movie, Review } from '@/payload-types'

type ReviewsPanelProps = {
  film: Pick<Movie, 'averageRating' | 'scoredReviewCount'>
  reviews: Review[]
}

export function ReviewsPanel({ film, reviews }: ReviewsPanelProps) {
  const scored = film.scoredReviewCount ?? 0

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-6 rounded-[4px] border border-line bg-paper p-6 md:p-12"
    >
      <h2 id="reviews-heading" className="border-b border-line pb-6 font-serif text-[32px] leading-[38px] md:text-4xl md:leading-[42px]">
        Reviews
      </h2>

      <div className="grid gap-6 pt-6 md:grid-cols-12 md:gap-12 md:pt-8">
        <div className="flex flex-col gap-2 border-b border-line pb-6 md:col-span-4 md:self-start md:border-r md:border-b-0 md:pr-6 md:pb-0">
          {typeof film.averageRating === 'number' ? (
            <>
              <StarRating value={film.averageRating} size={24} />
              <p className="text-sm leading-5 text-muted">
                Based on {scored} scored {scored === 1 ? 'review' : 'reviews'}
              </p>
            </>
          ) : (
            <>
              <p className="font-serif text-[26px] leading-8">Unrated</p>
              <p className="text-sm leading-5 text-muted">No scored reviews yet</p>
            </>
          )}
        </div>

        <div className="flex flex-col gap-12 md:col-span-8">
          {reviews.length === 0 ? (
            <p className="text-muted">No reviews have been published for this film yet.</p>
          ) : (
            reviews.map((review, index) => (
              <div key={review.id} className={index > 0 ? 'border-t border-line pt-12' : undefined}>
                <ReviewArticle review={review} />
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  )
}
