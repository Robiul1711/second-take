import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-page flex-col items-start gap-6 px-6 py-24 md:px-12">
      <p className="text-[13px] leading-[18px] font-medium tracking-[0.65px] text-accent uppercase">404</p>
      <h1 className="font-serif text-[40px] leading-[44px] md:text-[64px] md:leading-[68px]">
        This reel is missing.
      </h1>
      <p className="max-w-[46ch] text-[17px] leading-[27px] text-muted">
        The page you were looking for has been moved or never made the final cut.
      </p>
      <Button asChild>
        <Link href="/#films">Browse films</Link>
      </Button>
    </div>
  )
}
