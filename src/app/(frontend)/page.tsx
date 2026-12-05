import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/components/RenderBlocks'
import { parseFilters } from '@/lib/filters'
import { getPageBySlug } from '@/lib/queries'

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [page, params] = await Promise.all([getPageBySlug('home'), searchParams])
  if (!page) notFound()

  return (
    <div className="mx-auto flex max-w-page flex-col gap-12 px-6 pt-6 pb-16 md:gap-16 md:px-12 md:pt-12">
      <RenderBlocks blocks={page.layout} filters={parseFilters(params)} />
    </div>
  )
}
