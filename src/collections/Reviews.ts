import type { CollectionConfig, Field } from 'payload'

import { toId, updateMovieRating } from '@/hooks/updateMovieRating'

const score = (name: string, label: string): Field => ({
  name,
  label,
  type: 'number',
  min: 0,
  max: 5,
  admin: { step: 0.5, width: '25%' },
})

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'headline',
    group: 'Reviews',
    defaultColumns: ['headline', 'movie', 'critic', 'publishedAt'],
  },
  access: {
    read: () => true,
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'movie',
          type: 'relationship',
          relationTo: 'movies',
          required: true,
          index: true,
        },
        {
          name: 'critic',
          type: 'relationship',
          relationTo: 'critics',
          required: true,
        },
      ],
    },
    {
      name: 'headline',
      type: 'text',
      required: true,
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
    },
    {
      name: 'spoilers',
      type: 'richText',
      admin: { description: 'Hidden behind a "Show spoilers" button on the site.' },
    },
    {
      name: 'scores',
      type: 'group',
      admin: {
        description:
          'Scores out of 5. The overall score feeds the film rating; leave it empty for an unscored review.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            score('overall', 'Overall'),
            score('story', 'Story'),
            score('performances', 'Performances'),
            score('visuals', 'Visuals'),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      defaultValue: () => new Date().toISOString(),
      admin: { position: 'sidebar' },
    },
  ],
  hooks: {
    afterChange: [
      async ({ doc, previousDoc, req }) => {
        await updateMovieRating(doc.movie, req)
        const previousMovie = previousDoc?.movie
        if (previousMovie && toId(previousMovie) !== toId(doc.movie)) await updateMovieRating(previousMovie, req)
      },
    ],
    afterDelete: [({ doc, req }) => updateMovieRating(doc.movie, req)],
  },
}
