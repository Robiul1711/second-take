import type { CollectionConfig } from 'payload'

import { slugField } from '@/fields/slug'
import { revalidate } from '@/hooks/revalidate'

export const Movies: CollectionConfig = {
  slug: 'movies',
  admin: {
    useAsTitle: 'title',
    group: 'Films',
    defaultColumns: ['title', 'releaseYear', 'genre', 'averageRating'],
  },
  access: {
    read: () => true,
  },
  defaultSort: '-releaseYear',
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField('title'),
    {
      type: 'row',
      fields: [
        {
          name: 'releaseYear',
          type: 'number',
          required: true,
          min: 1888,
          max: 2100,
          index: true,
        },
        {
          name: 'genre',
          type: 'relationship',
          relationTo: 'genres',
          required: true,
          index: true,
        },
        {
          name: 'runtime',
          type: 'number',
          min: 1,
          admin: { description: 'Length in minutes' },
        },
      ],
    },
    {
      name: 'synopsis',
      type: 'textarea',
      required: true,
      admin: { description: 'One or two sentences shown on the hero and detail page.' },
    },
    {
      name: 'still',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'editorNote',
      type: 'textarea',
      admin: { description: 'Short note shown from the card menu ("View note").' },
    },
    {
      name: 'averageRating',
      type: 'number',
      index: true,
      admin: {
        readOnly: true,
        position: 'sidebar',
        description: 'Calculated from the overall scores of published reviews.',
      },
    },
    {
      name: 'ratingSort',
      type: 'number',
      index: true,
      defaultValue: -1,
      admin: { hidden: true },
    },
    {
      name: 'scoredReviewCount',
      type: 'number',
      defaultValue: 0,
      admin: {
        readOnly: true,
        position: 'sidebar',
      },
    },
  ],
  hooks: {
    afterChange: [
      ({ doc, previousDoc, req }) => {
        const paths = ['/', `/films/${doc.slug}`]
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) paths.push(`/films/${previousDoc.slug}`)
        revalidate(paths, req)
      },
    ],
    afterDelete: [({ doc, req }) => revalidate(['/', `/films/${doc.slug}`], req)],
  },
}
