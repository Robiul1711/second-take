import type { Block } from 'payload'

export const FilmDirectory: Block = {
  slug: 'filmDirectory',
  interfaceName: 'FilmDirectoryBlock',
  labels: { singular: 'Film directory', plural: 'Film directories' },
  fields: [
    {
      name: 'heading',
      type: 'text',
      defaultValue: 'Discover films',
    },
    {
      name: 'layout',
      type: 'select',
      required: true,
      defaultValue: 'list',
      options: [
        { label: 'List', value: 'list' },
        { label: 'Grid cards', value: 'grid' },
        { label: 'Slider cards', value: 'slider' },
      ],
      admin: {
        description: 'How films are presented. Grid paginates; the slider auto-loops.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'perPage',
          label: 'Films per page',
          type: 'number',
          defaultValue: 6,
          min: 1,
          max: 24,
          admin: {
            width: '50%',
            condition: (_, siblingData) => siblingData?.layout === 'grid',
          },
        },
        {
          name: 'limit',
          label: 'Films to show',
          type: 'number',
          defaultValue: 8,
          min: 1,
          max: 24,
          admin: {
            width: '50%',
            condition: (_, siblingData) => siblingData?.layout !== 'grid',
          },
        },
      ],
    },
    {
      name: 'showFilters',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Genre, release year and sort controls.' },
    },
  ],
}
