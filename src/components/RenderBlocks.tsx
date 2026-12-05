import { FeaturedHero } from '@/blocks/FeaturedHero/Component'
import { FilmDirectory } from '@/blocks/FilmDirectory/Component'
import type { FilmFilters } from '@/lib/filters'
import type { Page } from '@/payload-types'

type RenderBlocksProps = {
  blocks: Page['layout']
  filters: FilmFilters
}

export function RenderBlocks({ blocks, filters }: RenderBlocksProps) {
  return blocks.map((block) => {
    switch (block.blockType) {
      case 'featuredHero':
        return <FeaturedHero key={block.id} {...block} />
      case 'filmDirectory':
        return <FilmDirectory key={block.id} {...block} filters={filters} />
      default:
        return null
    }
  })
}
