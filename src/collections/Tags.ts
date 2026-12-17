import type { CollectionConfig } from "payload";

export const Tags: CollectionConfig = {
  slug: "tags",
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: "name",
  },
  tags: true,
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
  ],
  versions: false,
  authorship: false,
};
