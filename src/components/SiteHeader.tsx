import Link from 'next/link'

import { getPayloadClient } from '@/lib/payload'

const fallbackNav = [{ id: 'films', label: 'Films', href: '/#films' }]

export async function SiteHeader() {
  const payload = await getPayloadClient()
  const header = await payload.findGlobal({ slug: 'header', depth: 0 })
  const navItems = header.navItems?.length ? header.navItems : fallbackNav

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
          <ul className="flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.id ?? item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-11 items-center px-2 text-sm font-medium tracking-[0.1px] hover:text-accent"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
