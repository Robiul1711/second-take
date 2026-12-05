import Link from 'next/link'

export function SiteHeader() {
  return (
    <header className="border-b border-line bg-canvas">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:h-[72px] md:px-12">
        <Link
          href="/"
          className="flex min-h-11 items-center font-serif text-[26px] leading-8 tracking-[-0.65px]"
        >
          Second Take
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center">
            <li>
              <Link
                href="/#films"
                className="flex min-h-11 items-center px-2 text-sm font-medium tracking-[0.1px] hover:text-accent"
              >
                Films
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
