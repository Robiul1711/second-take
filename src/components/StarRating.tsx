import { cn } from '@/lib/utils'

const STAR_PATH =
  'M8 1.5 9.947 5.447 14.3 6.08l-3.147 3.067.74 4.333L8 11.433 4.107 13.48l.74-4.333L1.7 6.08l4.353-.633L8 1.5Z'

type StarRatingProps = {
  value: number
  size?: number
  tone?: 'accent' | 'inverse'
  className?: string
}

export function StarRating({ value, size = 16, tone = 'accent', className }: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, value))
  const label = `Rated ${Number(clamped.toFixed(2))} out of 5 stars`

  return (
    <span role="img" aria-label={label} className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: 5 }, (_, index) => {
        const fill = Math.max(0, Math.min(1, clamped - index))
        return (
          <span key={index} className="relative shrink-0" style={{ width: size, height: size }}>
            <Star size={size} className={tone === 'inverse' ? 'fill-white/35 stroke-white/50' : 'fill-star-empty stroke-line'} />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={size} className={tone === 'inverse' ? 'fill-paper stroke-paper' : 'fill-accent stroke-accent'} />
              </span>
            )}
          </span>
        )
      })}
    </span>
  )
}

function Star({ size, className }: { size: number; className: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={cn('block max-w-none', className)}>
      <path d={STAR_PATH} strokeWidth={0.83} strokeLinejoin="round" />
    </svg>
  )
}
