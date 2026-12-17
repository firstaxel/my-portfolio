import type { GlobalConfig } from "payload";

export const PortfolioSettings: GlobalConfig = {
  slug: "portfolio-settings",
  label: "Portfolio Settings",
  access: {
    read: () => true,
    update: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: "identity",
      type: "group",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "firstName", type: "text", required: true },
        { name: "lastName", type: "text", required: true },
        { name: "handle", type: "text" },
        { name: "brand", type: "text" },
        { name: "email", type: "email", required: true },
        { name: "location", type: "text" },
        { name: "timeZone", type: "text" },
        { name: "timeZoneLabel", type: "text" },
        { name: "url", type: "text", required: true },
        { name: "tagline", type: "textarea" },
      ],
    },
    {
      name: "roles",
      type: "array",
      fields: [{ name: "role", type: "text", required: true }],
    },
    {
      name: "navigation",
      type: "array",
      fields: [
        { name: "name", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "menuOnly", type: "checkbox", defaultValue: false },
      ],
    },
    {
      name: "socials",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "showInMenu", type: "checkbox", defaultValue: true },
      ],
    },
    {
      name: "about",
      type: "group",
      fields: [
        { name: "summary", type: "textarea" },
        {
          name: "paragraphs",
          type: "array",
          fields: [{ name: "text", type: "textarea", required: true }],
        },
      ],
    },
    {
      name: "services",
      type: "group",
      fields: [
        { name: "description", type: "textarea" },
        {
          name: "items",
          type: "array",
          fields: [
            { name: "title", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
            {
              name: "items",
              type: "array",
              fields: [{ name: "item", type: "text", required: true }],
            },
          ],
        },
      ],
    },
    {
      name: "techStack",
      type: "group",
      fields: [
        { name: "description", type: "textarea" },
        {
          name: "categories",
          type: "array",
          fields: [
            { name: "title", type: "text", required: true },
            {
              name: "technologies",
              type: "array",
              dbName: "tech_stack_technologies",
              fields: [
                { name: "name", type: "text", required: true },
                {
                  name: "icon",
                  type: "text",
                  admin: { description: "Legacy or external icon URL." },
                },
                { name: "iconMedia", type: "upload", relationTo: "media" },
              ],
            },
          ],
        },
      ],
    },
    { name: "contactMessage", type: "textarea" },
    {
      name: "marqueeItems",
      type: "array",
      fields: [{ name: "text", type: "text", required: true }],
    },
  ],
  versions: false,
  authorship: false,
};
