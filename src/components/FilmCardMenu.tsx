'use client'

import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import Link from 'next/link'
import { useState } from 'react'

import { cn } from '@/lib/utils'

type FilmCardMenuProps = {
  title: string
  href: string
  note?: string | null
}

export function FilmCardMenu({ title, href, note }: FilmCardMenuProps) {
  const [copied, setCopied] = useState(false)

  const copyLink = async () => {
    await navigator.clipboard.writeText(new URL(href, window.location.origin).toString())
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={`More options for ${title}`}
        className="relative z-10 -mr-2 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-[4px] outline-none focus-visible:ring-2 focus-visible:ring-current"
      >
        <span className="flex flex-col gap-1" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span key={dot} className="size-1 rounded-full bg-line group-hover/card:bg-paper/70 group-focus-within/card:bg-paper/70" />
          ))}
        </span>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-50 w-72 rounded-[4px] border border-line bg-paper p-1 text-ink shadow-[0_8px_24px_rgba(36,33,31,0.12)]"
        >
          {note && (
            <div className="border-b border-line px-3 pt-2 pb-3">
              <p className="mb-1 text-[13px] leading-[18px] font-medium tracking-[0.65px] text-accent uppercase">
                Editor&rsquo;s note
              </p>
              <p className="text-sm leading-5">{note}</p>
            </div>
          )}
          <MenuItem asChild>
            <Link href={href}>Read review</Link>
          </MenuItem>
          <MenuItem onSelect={(event) => { event.preventDefault(); void copyLink() }}>
            {copied ? 'Link copied' : 'Copy link'}
          </MenuItem>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  )
}

function MenuItem({ className, ...props }: React.ComponentProps<typeof DropdownMenu.Item>) {
  return (
    <DropdownMenu.Item
      className={cn(
        'flex min-h-10 cursor-pointer items-center rounded-[2px] px-3 text-sm font-medium outline-none select-none data-[highlighted]:bg-frame',
        className,
      )}
      {...props}
    />
  )
}
