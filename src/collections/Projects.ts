import type { CollectionConfig } from "payload";

export const Projects: CollectionConfig = {
  slug: "projects",
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "type", "_status", "updatedAt"],
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    { name: "slug", type: "slug", useAsSlug: "title" },
    {
      name: "order",
      type: "number",
      defaultValue: 999,
      admin: {
        position: "sidebar",
        description: "Lower numbers appear first in the portfolio.",
      },
    },
    { name: "type", type: "text", required: true },
    { name: "role", type: "text", required: true },
    { name: "description", type: "textarea", required: true },
    { name: "overview", type: "textarea" },
    { name: "challenge", type: "textarea" },
    { name: "solution", type: "textarea" },
    { name: "accent", type: "text", defaultValue: "#C45D3E" },
    {
      name: "tech",
      type: "array",
      fields: [{ name: "name", type: "text", required: true }],
    },
    {
      name: "stats",
      type: "array",
      fields: [
        { name: "value", type: "text", required: true },
        { name: "label", type: "text", required: true },
      ],
    },
    {
      name: "myRole",
      type: "array",
      fields: [{ name: "item", type: "textarea", required: true }],
    },
    {
      name: "images",
      type: "array",
      fields: [
        {
          name: "url",
          type: "text",
          admin: {
            description:
              "Legacy or external image URL. Use an upload below to select CMS media.",
          },
        },
        { name: "media", type: "upload", relationTo: "media" },
      ],
    },
    {
      name: "hoverImage",
      type: "text",
      admin: { description: "Image URL or path from /public." },
    },
    { name: "hoverMedia", type: "upload", relationTo: "media" },
    { name: "github", type: "text" },
    { name: "liveUrl", type: "text" },
  ],
  authorship: false,
};
