import Link from 'next/link'

import { cn } from '@/lib/utils'

type PaginationProps = {
  page: number
  totalPages: number
  totalDocs: number
  pageSize: number
  hrefForPage: (page: number) => string
}

const base =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-[4px] border px-4 text-[13px] leading-[18px] font-medium tracking-[0.1px] transition-colors'

export function Pagination({ page, totalPages, totalDocs, pageSize, hrefForPage }: PaginationProps) {
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, totalDocs)

  return (
    <nav
      aria-label="Film directory pagination"
      className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-sm leading-5 text-muted" aria-live="polite">
        Showing {from}–{to} of {totalDocs} films
      </p>
      {totalPages > 1 && (
        <ul className="flex flex-wrap items-center gap-1">
          <li>
            <PageLink href={page > 1 ? hrefForPage(page - 1) : null} label="Previous page">
              <Arrow direction="left" />
              Previous
            </PageLink>
          </li>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
            <li key={number}>
              {number === page ? (
                <span aria-current="page" className={cn(base, 'border-accent bg-accent text-paper')}>
                  {number}
                </span>
              ) : (
                <Link
                  href={hrefForPage(number)}
                  scroll={false}
                  aria-label={`Page ${number}`}
                  className={cn(base, 'border-line bg-paper text-ink hover:border-ink')}
                >
                  {number}
                </Link>
              )}
            </li>
          ))}
          <li>
            <PageLink href={page < totalPages ? hrefForPage(page + 1) : null} label="Next page">
              Next
              <Arrow direction="right" />
            </PageLink>
          </li>
        </ul>
      )}
    </nav>
  )
}

function PageLink({ href, label, children }: { href: string | null; label: string; children: React.ReactNode }) {
  if (!href) {
    return (
      <span aria-disabled="true" aria-label={label} className={cn(base, 'cursor-not-allowed border-line bg-frame text-muted')}>
        {children}
      </span>
    )
  }
  return (
    <Link href={href} scroll={false} aria-label={label} className={cn(base, 'border-line bg-paper text-ink hover:border-ink')}>
      {children}
    </Link>
  )
}

function Arrow({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 14 14" className={cn('size-[14px] fill-current', direction === 'left' && 'rotate-180')}>
      <path d="M9.435 7.583H2.333V6.417h7.102L6.169 3.15 7 2.333 11.667 7 7 11.667l-.831-.817 3.266-3.267Z" />
    </svg>
  )
}
