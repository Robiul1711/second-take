import { RichText } from '@/components/RichText'
import { SpoilerToggle } from '@/components/SpoilerToggle'
import { StarRating } from '@/components/StarRating'
import type { Review } from '@/payload-types'

const criteria = [
  { key: 'story', label: 'Story' },
  { key: 'performances', label: 'Performances' },
  { key: 'visuals', label: 'Visuals' },
] as const

export function ReviewArticle({ review }: { review: Review }) {
  const critic = typeof review.critic === 'object' ? review.critic.name : null
  const scores = criteria.flatMap(({ key, label }) => {
    const value = review.scores?.[key]
    return typeof value === 'number' ? [{ label, value }] : []
  })

  return (
    <article className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        {critic && (
          <p className="text-[13px] leading-[18px] font-medium tracking-[0.1px] text-accent">{critic}</p>
        )}
        <h3 className="font-serif text-[26px] leading-8">{review.headline}</h3>
      </header>

      {scores.length > 0 && (
        <dl className="flex flex-col gap-3 border-y border-line py-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-8">
          {scores.map((score) => (
            <div key={score.label} className="flex items-center gap-2">
              <dt className="text-[13px] leading-[18px] font-medium tracking-[0.1px] text-muted">{score.label}</dt>
              <dd>
                <StarRating value={score.value} size={14} />
              </dd>
            </div>
          ))}
        </dl>
      )}

      <RichText data={review.body} className="max-w-[732px]" />

      {review.spoilers && (
        <SpoilerToggle>
          <RichText data={review.spoilers} className="max-w-[732px]" />
        </SpoilerToggle>
      )}
    </article>
  )
}
