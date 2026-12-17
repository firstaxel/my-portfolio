import path, { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { sharpTransformer } from "@payloadcms/transformer-sharp";
import { buildConfig } from "payload";

import { Folders } from "./collections/Folders";
import { Media } from "./collections/Media";
import { Projects } from "./collections/Projects";
import { Tags } from "./collections/Tags";
import { Users } from "./collections/Users";
import { PortfolioSettings } from "./globals/PortfolioSettings";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(__dirname),
    },
  },
  collections: [Users, Media, Folders, Tags, Projects],
  globals: [PortfolioSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    push: false,
    pool: {
      connectionString:
        process.env.NODE_ENV === "production"
          ? process.env.PROD_DATABASE_URL
          : process.env.DATABASE_URL,
      max: 20,
    },
  }),
  storage: [
    s3Storage({
      bucket: process.env.S3_BUCKET,
      collections: { media: true },
      config: {
        region: process.env.S3_BUCKET_REGION,
        endpoint: process.env.S3_BUCKET_ENDPOINT,
        credentials: {
          accessKeyId: process.env.S3_BUCKET_ACCESS_KEY_ID,
          secretAccessKey: process.env.S3_BUCKET_SECRET_ACCESS_KEY,
        },
      },
    }),
  ],
  upload: {
    transformers: [sharpTransformer()],
  },
  localization: {
    locales: [{ code: "en", label: "English" }],
    fallback: true,
    defaultLocale: "en",
  },
});
