import type { CollectionConfig } from 'payload'

import { FeaturedHero } from '@/blocks/FeaturedHero/config'
import { FilmDirectory } from '@/blocks/FilmDirectory/config'
import { slugField } from '@/fields/slug'
import { revalidate } from '@/hooks/revalidate'

const pathFor = (slug?: string | null) => (slug === 'home' ? '/' : `/${slug}`)

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    description: 'The page with the slug "home" is the homepage.',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField('title'),
    {
      name: 'layout',
      type: 'blocks',
      blocks: [FeaturedHero, FilmDirectory],
      required: true,
    },
  ],
  hooks: {
    afterChange: [({ doc, req }) => revalidate([pathFor(doc.slug)], req)],
    afterDelete: [({ doc, req }) => revalidate([pathFor(doc.slug)], req)],
  },
}
