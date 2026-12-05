import type { CollectionConfig } from 'payload'

import { slugField } from '@/fields/slug'
import { revalidate } from '@/hooks/revalidate'

export const Genres: CollectionConfig = {
  slug: 'genres',
  admin: {
    useAsTitle: 'name',
    group: 'Films',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      unique: true,
    },
    slugField('name'),
  ],
  hooks: {
    afterChange: [({ req }) => revalidate(['/'], req)],
  },
}
