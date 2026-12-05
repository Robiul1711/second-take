import type { CollectionConfig } from 'payload'

export const Critics: CollectionConfig = {
  slug: 'critics',
  admin: {
    useAsTitle: 'name',
    group: 'Reviews',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
  ],
}
