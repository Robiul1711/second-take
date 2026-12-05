'use client'

import { useId, useState } from 'react'

import { Button } from '@/components/ui/button'

export function SpoilerToggle({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="flex flex-col gap-4">
      <div
        id={id}
        hidden={!open}
        className="border-l-2 border-accent pl-4"
      >
        <p className="mb-2 text-[13px] leading-[18px] font-medium tracking-[0.65px] text-accent uppercase">
          Spoilers
        </p>
        {children}
      </div>
      <Button
        variant="outline"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="w-full sm:w-fit"
      >
        {open ? 'Hide spoilers' : 'Show spoilers'}
      </Button>
    </div>
  )
}
