import type { CollectionConfig } from "payload";

export const Folders: CollectionConfig = {
  slug: "folders",
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: "name",
  },
  folders: true,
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
