import type { Block } from 'payload'

export const FeaturedHero: Block = {
  slug: 'featuredHero',
  interfaceName: 'FeaturedHeroBlock',
  labels: { singular: 'Featured hero', plural: 'Featured heroes' },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'Editor’s pick',
    },
    {
      name: 'movie',
      type: 'relationship',
      relationTo: 'movies',
      required: true,
    },
    {
      name: 'ctaLabel',
      label: 'Button label',
      type: 'text',
      defaultValue: 'Read reviews',
    },
  ],
}
